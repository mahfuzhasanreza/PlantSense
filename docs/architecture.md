# PlantSense architecture

This document describes how the PlantSense components talk to each other: the end-to-end sequence, every network and serial interface, and the data that crosses each one.

## Components

| Component | Folder | Runs on | Talks to |
| --- | --- | --- | --- |
| ESP32-CAM firmware | `firmware/src/cam` | ESP32-CAM (AI-Thinker) | ESP32 hub (UART) |
| ESP32 hub firmware | `firmware/src/hub` | ESP32-WROOM-32 | ESP32-CAM (UART), edge server (HTTP) |
| Edge server | `firmware/pi5_server.py` | Raspberry Pi 5 | ESP32 hub (HTTP), REST API (HTTPS) |
| REST API | `apps/api` | Vercel (serverless) | MongoDB Atlas, edge server, dashboard |
| Web dashboard | `apps/web` | Browser (Firebase / Vercel hosting) | REST API (HTTPS) |
| Model training | `ml` | Google Colab | Produces the `.tflite` used by the edge server |

## End-to-end sequence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Hub as ESP32 hub
    participant Cam as ESP32-CAM
    participant Pi as Edge server (Pi 5)
    participant API as REST API (Vercel)
    participant DB as MongoDB Atlas
    participant Web as Web dashboard

    User->>Hub: Press button (GPIO 14)
    Hub->>Hub: OLED "Capturing…", red LED blinks
    Hub->>Cam: 'C'
    Cam->>Cam: Flash on, capture 640×480 JPEG
    Cam-->>Hub: PVIC · length · CRC16 · JPEG
    Hub->>Hub: Check length ≤ 400 KB and CRC16
    Hub->>Pi: POST /upload (image/jpeg)
    Pi->>Pi: Save upload/image_TIMESTAMP.jpg
    Pi->>Pi: Resize 224×224, run ResNet50 TFLite
    Pi-->>Hub: 200 {leaf_name, disease, solution, timestamp, metrics}
    Hub->>User: OLED result · green LED · buzzer
    Pi-)API: POST /diseases {plantType, diseaseType, treatment, confidence}
    API->>DB: insertOne
    loop every 30 s
        Web->>API: GET /diseases
        API->>DB: find({})
        API-->>Web: {success, count, data[]}
    end
    loop every 5 s
        Hub->>Pi: GET /result
        Pi-->>Hub: latest result (OLED refresh if new timestamp)
    end
```

## Interfaces

### 1. ESP32-CAM ↔ ESP32 hub (UART)

| Property | Value |
| --- | --- |
| Pins | CAM GPIO 1 (TX) → hub GPIO 16 (RX2); CAM GPIO 3 (RX) ← hub GPIO 17 (TX2) |
| Settings | 921,600 baud, 8N1 |
| Request | Single byte `C` |
| Response | `PVIC` + uint32 length (BE) + uint16 CRC16 (BE) + JPEG; or `PVIE` + 0 + 0 on capture failure |
| CRC | Modbus CRC16, poly `0xA001`, init `0xFFFF` |

### 2. ESP32 hub → edge server (HTTP, local Wi-Fi)

| Endpoint | Request | Response |
| --- | --- | --- |
| `POST /upload` | Raw JPEG, `Content-Type: image/jpeg` | `{status, message, size_bytes, timestamp, filename, leaf_name, disease, solution, metrics}` |
| `GET /result` | — | Latest result, or `404 {"error": "No analysis available yet"}` |

### 3. Edge server → REST API (HTTPS)

`POST https://plant-disease-detection-server-one.vercel.app/diseases`

```json
{
  "plantType": "Tomato - Late Blight",
  "diseaseType": "Tomato Late Blight",
  "treatment": "Remove plants and treat with a systemic fungicide immediately.",
  "confidence": "95%"
}
```

Sent from a background thread so the device response is not delayed.

### 4. Web dashboard → REST API (HTTPS)

`GET /diseases` returns every record:

```json
{
  "success": true,
  "message": "Disease data retrieved successfully",
  "count": 31,
  "data": [
    {
      "_id": "68f5bcf782f4fe994c27fb40",
      "plantType": "Tomato - Late Blight",
      "diseaseType": "Tomato Late Blight",
      "treatment": "Remove plants and treat with a systemic fungicide immediately.",
      "confidence": "95%",
      "createdAt": "2025-10-20T04:39:51.000Z",
      "updatedAt": "2025-10-20T04:39:51.000Z"
    }
  ]
}
```

The full endpoint list is in [`apps/api/README.md`](../apps/api/README.md#api-reference).

## Deployment view

```mermaid
flowchart LR
    subgraph LAN["Local network (2.4 GHz Wi-Fi)"]
        HUB["ESP32 hub"]
        PI["Raspberry Pi 5<br/>:8000"]
    end
    subgraph Vercel
        API["Express API"]
    end
    subgraph Atlas["MongoDB Atlas"]
        DB[("plantDiseaseDB.diseases")]
    end
    subgraph Hosting["Firebase Hosting / Vercel"]
        WEB["React SPA"]
    end
    Browser(["Browser"]) --> WEB
    Browser -- "fetch" --> API
    HUB -- "HTTP" --> PI
    PI -- "HTTPS" --> API
    API --> DB
```

## Known limitations

- The edge server scales pixels to [0, 1], but the model was trained with `resnet50.preprocess_input`. Aligning the two should improve on-device accuracy.
- Confidence sent to the cloud is fixed at 95% by the edge server, and the API then replaces it with a random 80–99%. The real model confidence is only in the `/upload` response.
- The REST API has no authentication.
