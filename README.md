# MediHope

**MediHope** is a full-stack medicine donation and community aid platform that bridges the gap between people who have unused, unexpired medicines and underprivileged individuals who need them.

- **Live Website:** [https://medihope.vercel.app/](https://medihope.vercel.app/)
- **Backend API:** [https://hopebridge-server-4car.onrender.com](https://hopebridge-server-4car.onrender.com)

---

## Key Features

- **AI-Powered Aadhaar OCR Onboarding:** Needy/recipient users can upload photos of the front and back of their Aadhaar card. The backend uploads the images to **Cloudinary** and uses **Google Gemini (`gemini-2.0-flash`)** to extract Name, DOB, Gender, Aadhaar Number, and Address in structured JSON, auto-filling the registration form.
- **Role-Based Registration & Profiles:** Separate onboarding and profile update flows for **Donors** and **Needy/Recipients**, with profile and ID document uploads stored on Cloudinary.
- **Medicine Donation & Listing:** Donors can list unused medicines with company name, expiry date, packing, quantity, and contact details.
- **Expiry-Safe Medicine Discovery:** The `/medicine/fetch` endpoint filters out expired medicines (`expdate >= today`) so recipients only see valid, usable medicines.
- **Automated Midnight Cleanup:** A `node-cron` job runs daily at `00:00` IST (`Asia/Kolkata`)—and once on server startup—to automatically delete expired medicines from MongoDB.
- **Dashboards & Directories:** Dedicated views for Donor Dashboard, Needy Dashboard, Listed Medicines, and Registered Needy List.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, Framer Motion, React Router DOM v7, Axios, Lucide React |
| **Backend** | Node.js, Express 5, `express-fileupload`, `node-cron`, `cors`, `dotenv` |
| **Database** | MongoDB Atlas, Mongoose 8 |
| **AI & Cloud** | Google Generative AI (`@google/generative-ai` / `gemini-2.0-flash`), Cloudinary |
| **Deployment** | Vercel / Netlify (Frontend), Render (Backend) |

---

## Project Structure

```text
MediHope/
├── MediHope-Frontend/        # React + Vite frontend
│   ├── public/               # Static assets, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── config/url.js     # Backend API base URL
│   │   ├── HomePage.jsx      # Landing page
│   │   ├── Signup.jsx        # Role selection (Donor / Recipient)
│   │   ├── NeedyProfile.jsx  # Needy registration with Aadhaar AI OCR
│   │   ├── donordetails.jsx  # Donor registration & profile update
│   │   ├── AvailMed.jsx      # Donate / update medicine form
│   │   ├── ListedMed.jsx     # Browse available non-expired medicines
│   │   ├── DonorDashboard.jsx
│   │   ├── NeedyDashboard.jsx
│   │   └── NeedyList.jsx
│   └── package.json
│
└── MediHope-Server/          # Node.js + Express backend
    ├── Controllers/          # donorController, needyController, medicineController
    ├── modals/               # Mongoose schemas (User, Donor, Needy, Medicine)
    ├── routes/               # Express routers (/donor, /needy, /medicine)
    ├── server.js             # App entry point, MongoDB connection, cron job
    └── package.json
```

---

## API Endpoints

### Donor (`/donor`)
- `POST /donor/signup` or `/donor/save` — Register a new donor (with Aadhaar & profile image upload)
- `POST /donor/update` — Update donor profile
- `GET /donor/fetch` — Fetch all donors
- `GET /donor/fetch/:email` — Fetch a donor by email

### Needy (`/needy`)
- `POST /needy/save` — Register a needy user
- `POST /needy/update` — Update needy profile
- `GET /needy/getall` — Fetch all needy profiles
- `GET /needy/fetch/:email` — Fetch a needy profile by email
- `POST /needy/aadhaar` — Extract Name, DOB, Gender, and Aadhaar Number from Aadhaar front image
- `POST /needy/aadhaarback` — Extract Address from Aadhaar back image

### Medicine (`/medicine`)
- `POST /medicine/save` — List a new medicine
- `POST /medicine/update` — Update an existing medicine listing
- `GET /medicine/fetch` — Fetch all non-expired medicines

---

## Local Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd MediHope
```

### 2. Backend Setup (`MediHope-Server`)
```bash
cd MediHope-Server
npm install
```

Create a `.env` file in `MediHope-Server/` with:
```env
PORT=2024
mongo_url=your_mongodb_atlas_connection_string
cloudinary_cloud_name=your_cloudinary_cloud_name
cloudinary_api_key=your_cloudinary_api_key
cloudinary_api_secret=your_cloudinary_api_secret
GOOGLE_API_KEY=your_google_gemini_api_key
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup (`MediHope-Frontend`)
```bash
cd ../MediHope-Frontend
npm install
npm run dev
```

*(Optional)* Update `MediHope-Frontend/src/config/url.js` to point to `http://localhost:2024` for local development.
