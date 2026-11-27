<div align="center">

# 🌱 PlantSense

**IoT plant disease detection: capture a leaf, diagnose it with AI at the edge, and track every scan in the cloud**

[![ESP32](https://img.shields.io/badge/ESP32-Arduino-E7352C?logo=espressif&logoColor=white)](firmware)
[![Raspberry Pi 5](https://img.shields.io/badge/Raspberry_Pi-5-A22846?logo=raspberrypi&logoColor=white)](firmware)
[![TensorFlow Lite](https://img.shields.io/badge/TensorFlow_Lite-ResNet50-FF6F00?logo=tensorflow&logoColor=white)](ml)
[![Express](https://img.shields.io/badge/API-Express_+_MongoDB-47A248?logo=mongodb&logoColor=white)](apps/api)
[![React](https://img.shields.io/badge/Dashboard-React_19-61DAFB?logo=react&logoColor=black)](apps/web)

[Live site](https://yourplantsense.vercel.app) · [Demo video](https://youtu.be/vgtTrY1KByk) · [REST API](https://plant-disease-detection-server-one.vercel.app/diseases) · [Project page](https://www.mahfuzhasanreza.dev/projects/plantsense)

</div>

---

## Table of contents

- [The problem](#the-problem)
- [How PlantSense works](#how-plantsense-works)
- [System architecture](#system-architecture)
- [Repository layout](#repository-layout)
- [Highlights](#highlights)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Model performance](#model-performance)
- [Documentation](#documentation)
- [Team](#team)
- [License](#license)

## The problem

Plant diseases spread quickly. By the time a grower notices one by eye, much of the crop may already be affected, and expert diagnosis is slow and not always available.

PlantSense puts a low-cost camera next to the plant. Press a button and it photographs a leaf, classifies the disease with a ResNet50 model running on a Raspberry Pi, shows the diagnosis and treatment on the device within seconds, and records the scan on a web dashboard.

## How PlantSense works

```mermaid
flowchart LR
    A(["1 · Press button"]) --> B["2 · ESP32-CAM<br/>captures leaf with flash"]
    B --> C["3 · ESP32 hub<br/>verifies image (CRC16)"]
    C --> D["4 · Raspberry Pi 5<br/>ResNet50 TFLite inference"]
    D --> E["5 · OLED + LEDs + buzzer<br/>show diagnosis"]
    D --> F["6 · Cloud API<br/>stores result"]
    F --> G["7 · Web dashboard<br/>stats & history"]
```

## System architecture

```mermaid
flowchart TB
    subgraph Device["🌿 On-site device — firmware/"]
        BTN(["Push button"]) --> HUB
        CAM["<b>ESP32-CAM</b><br/>OV2640 · LED flash"]
        HUB["<b>ESP32 hub</b><br/>ESP32-WROOM-32"]
        HUB -- "'C' command" --> CAM
        CAM -- "JPEG packet · UART 921.6 kbaud<br/>magic + length + CRC16" --> HUB
        HUB --> UI["OLED · status LEDs · buzzer"]
    end

    subgraph Edge["🖥️ Edge — firmware/pi5_server.py"]
        PI["<b>Raspberry Pi 5</b><br/>FastAPI :8000<br/>TFLite ResNet50 · 38 classes"]
    end

    subgraph Cloud["☁️ Cloud"]
        API["<b>Express API</b> — apps/api<br/>Vercel"]
        DB[("MongoDB Atlas")]
        WEB["<b>React dashboard</b> — apps/web<br/>Firebase / Vercel"]
    end

    subgraph ML["🧠 Training — ml/"]
        NB["Colab notebook<br/>PlantVillage · 54k images"]
    end

    HUB -- "POST /upload (Wi-Fi)<br/>GET /result (poll)" --> PI
    PI -- "POST /diseases" --> API
    API <--> DB
    WEB -- "GET /diseases · every 30 s" --> API
    NB -.->|exports .tflite| PI
```

A step-by-step sequence and the data contracts between components are in [`docs/architecture.md`](docs/architecture.md).

## Repository layout

```
PlantSense/
├── apps/
│   ├── web/        React 19 + Vite dashboard            (was plant-sense-client)
│   └── api/        Express + MongoDB REST API            (was plant-sense-server)
├── firmware/       ESP32-CAM + ESP32 hub firmware,
│                   Raspberry Pi 5 FastAPI edge server    (was plant-sense-esp32-modules)
├── ml/             ResNet50 training notebook + TFLite   (was plant-sense-resnet50)
└── docs/
    └── architecture.md
```

Each folder keeps its own README, and its full commit history was imported, so `git log -- apps/web` shows the original commits.

| Component | Folder | README | Original repository |
| --- | --- | --- | --- |
| Web dashboard | [`apps/web`](apps/web) | [README](apps/web/README.md) | [plant-sense-client](https://github.com/mahfuzhasanreza/plant-sense-client) |
| REST API | [`apps/api`](apps/api) | [README](apps/api/README.md) | [plant-sense-server](https://github.com/mahfuzhasanreza/plant-sense-server) |
| Firmware & edge server | [`firmware`](firmware) | [README](firmware/README.md) | [plant-sense-esp32-modules](https://github.com/mahfuzhasanreza/plant-sense-esp32-modules) |
| ML model | [`ml`](ml) | [README](ml/README.md) | [plant-sense-resnet50](https://github.com/mahfuzhasanreza/plant-sense-resnet50) |

## Highlights

- **Reliable image transfer between two microcontrollers.** A JPEG of tens of KB over UART can silently drop or corrupt bytes, so the camera frames each image with a 4-byte marker, its length and a CRC16 checksum at 921,600 baud. The hub rejects any damaged image.
- **Results without a computer.** The hub shows status and the diagnosis on an OLED, lights a green or red LED, and sounds a buzzer, while the same result is saved for the dashboard.
- **Edge inference.** A ResNet50 TFLite model on a Raspberry Pi 5 classifies 38 PlantVillage classes across 14 crops and returns a treatment recommendation. A colour-based heuristic takes over if the model cannot load.
- **Live dashboard.** Scan statistics, the latest scan, and a full history with search, health filters, sorting and CSV export, refreshed every 30 seconds.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Firmware | C++ (Arduino), PlatformIO, ESP32-CAM (OV2640), ESP32-WROOM-32, ArduinoJson, Adafruit SH1106/SSD1306 |
| Edge server | Raspberry Pi 5, Python, FastAPI, Uvicorn, TensorFlow Lite, Pillow, NumPy |
| Machine learning | TensorFlow / Keras, ResNet50 (ImageNet), PlantVillage, Google Colab, Streamlit |
| Backend | Node.js, Express 4, MongoDB Atlas, Vercel |
| Frontend | React 19, Vite 7, Tailwind CSS 4, DaisyUI, React Router 7, Framer Motion, Firebase Hosting |

## Quick start

Clone the monorepo:

```bash
git clone git@github.com:mahfuzhasanreza/PlantSense.git
cd PlantSense
```

| Component | Commands | Details |
| --- | --- | --- |
| Web dashboard | `cd apps/web && npm install && npm run dev` | [apps/web](apps/web/README.md) |
| REST API | `cd apps/api && npm install && node index.js` (needs `.env` with `DB_USER`, `DB_PASS`) | [apps/api](apps/api/README.md) |
| ESP32-CAM | `cd firmware && pio run -e esp32cam -t upload` | [firmware](firmware/README.md#getting-started) |
| ESP32 hub | `cd firmware && pio run -e esp32hub -t upload` | [firmware](firmware/README.md#getting-started) |
| Edge server (Pi 5) | `cd firmware && uvicorn pi5_server:app --host 0.0.0.0 --port 8000` | [firmware](firmware/README.md#5-start-the-edge-server-on-the-raspberry-pi) |
| Model training | Open `ml/notebooks/datase with stramlet.ipynb` in Colab | [ml](ml/README.md#reproducing-the-training) |

## Model performance

ResNet50 backbone (ImageNet, frozen) with a dense classification head, trained on 54,305 PlantVillage colour images (80/10/10 split):

| Split | Accuracy |
| --- | --- |
| Training | 99.1% |
| Validation | 98.7% |
| **Test** | **98.4%** |

See [`ml/README.md`](ml/README.md) for the architecture, training pipeline and all 38 classes.

## Documentation

- [Architecture and data contracts](docs/architecture.md)
- [Web dashboard](apps/web/README.md)
- [REST API reference](apps/api/README.md#api-reference)
- [Firmware, wiring and UART protocol](firmware/README.md)
- [Model training](ml/README.md)

## Team

| Name | Role |
| --- | --- |
| **Mahfuz Hasan Reza** | ESP32 and web developer: ESP32-CAM and hub firmware, React dashboard, Express API, project workflow, documentation |
| **Provat Kundu** | ML model developer: trained ResNet50 on PlantVillage and exported it to TFLite |
| **Sumaiya Supti** | Researcher and Raspberry Pi developer |
| **Fahmida** | Hardware specialist: component setup and interfacing |
| **Zareen** | Researcher and Raspberry Pi developer, system testing |

Supervised by **Sidratul Tanzila Tasmi**.

## License

Each component keeps the license stated in its own README.
