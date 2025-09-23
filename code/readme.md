# 🚦 India-Specific Navigation Prototype – Dwarka Road Network

## ✅ Tasks Accomplished
- **Task 1:** Collected ground-truth data on 20–40 real roads in Dwarka, including potholes, encroachments, lighting, drainage, surface quality, and travel times.  
- **Task 2:** Built a dataset of **400–800 real road segments** with micro-level measurements.  
- **Task 3:** Designed and implemented a **multimodal routing engine** that provides multiple meaningful route options (fastest, eco-friendly, safest, cheapest, scenic, most popular).  
- **Task 4:** Developed a demo navigation app that displays route comparisons with **photos, ETAs, and fare details**.  
- **Task 5:** Validated India-specific realities against Google Maps and highlighted **unique improvements**.  

---

## 🛠️ Technology Stack  
This project leverages the following technologies:

- **Python:** Core programming language for data collection, preprocessing, and routing algorithms.  
- **JavaScript:** Used for building interactive frontend components of the demo navigation app.  
- **Pandas:** For efficient dataset creation, cleaning, and analysis of road segment data.  
- **GeoPandas:** For handling geospatial road network data, mapping, and route visualizations.  
- **Scikit-learn:** For route scoring, optimization, and applying ML-based predictions on safety/eco-friendliness.  
- **Leaflet.js:** For rendering interactive maps and visualizing real road conditions.  
- **Lucion (UI Library):** For building a clean and responsive UI.  
- **Mapbox:** For customizable maps and geospatial visualization tailored to Indian urban contexts.  
- **React Native:** To build a cross-platform mobile demo app for route navigation.  
- **Flutter:** For exploring an alternative mobile UI with smooth, native-like performance.  

---

## ✨ Key Features
- **Ground Reality Data:** Captures potholes, encroachments, lighting, drainage, and surface quality instead of assuming ideal roads.  
- **Multiple Routing Modes:** Users can choose between **fastest, eco-friendly, safest, cheapest, scenic, and most popular** routes.  
- **Public Transport Integration:** Realistic **bus + metro** routes with accurate fares and last-mile connectivity.  
- **Cultural Awareness:** Includes scenic and culturally significant routes (parks, markets, monuments).  
- **Data Transparency:** Each suggested route is backed by **photos and segment-level ground observations**.  

---

## ⚙️ Local Setup Instructions  

### 📌 Windows
1. **Clone the Repository**  
   ```bash
   git clone GITHUB_LINK_TO_THE_REPO
   cd REPO_DIRECTORY
   ```

2. **Set Up Python Environment**  
   ```bash
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Set Up JavaScript/React Environment**  
   ```bash
   npm install
   npm run dev
   ```

4. **Run Backend + Frontend Together**  
   - Start backend server (Python/Flask or Node/Express).  
   - Start frontend (React Native or Flutter app).  

---

### 📌 macOS
1. **Clone the Repository**  
   ```bash
   git clone GITHUB_LINK_TO_THE_REPO
   cd REPO_DIRECTORY
   ```

2. **Set Up Python Environment**  
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

3. **Set Up JavaScript/React Environment**  
   ```bash
   npm install
   npm run dev
   ```

4. **Run Backend + Frontend Together**  
   - Start backend server.  
   - Launch the frontend app.  

---

## 🔮 Future Roadmap
- **Expand Dataset Coverage:** Scale beyond Dwarka to capture **Delhi-wide road conditions**.  
- **AI-Powered Predictions:** Use ML models to **predict road wear, congestion, and safety risks** over time.  
- **Crowdsourced Reporting:** Allow users to **report potholes, broken lights, encroachments** directly in the app.  
- **Weather & Seasonal Adaptation:** Adjust routing based on **rain, flooding, heatwaves, or pollution levels**.  
- **EV-Friendly Routing:** Add routes optimized for **electric vehicles** with charging station integration.  
- **Tourism Mode:** Introduce **city exploration routes** highlighting culture, food streets, and monuments.  
- **Open Data APIs:** Provide an **API layer** so startups/researchers can use our road condition datasets.  
- **Partnerships:** Collaborate with **municipal bodies** for smart city planning & better road maintenance insights.  

---

👉 This roadmap ensures the project grows from a **Dwarka prototype** to a **nationwide navigation solution** that truly understands **India’s roads and lifestyle.**  
