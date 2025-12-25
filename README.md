# 🚀 AI-Powered DSA Tracker & Quiz Generator

![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4.3-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-AI-8E75B2?style=for-the-badge&logo=googlebard&logoColor=white)

> **Master Data Structures and Algorithms through Active Recall and Intelligent Revision.**

## 📖 Overview

The **AI DSA Tracker** is a full-stack application designed to solve the common problem of "passive learning" in coding interviews. Instead of randomly solving problems, this platform helps developers **master topics** by recommending related problems and generating personalized quizzes.

Most platforms present problems in a random order, making it difficult to gain command over specific concepts. This application leverages **Google's Gemini AI** to act as a smart tutor, ensuring you revisit and reinforce key concepts effectively.

---

## ✨ Key Features

* **🤖 AI-Powered Recommendations:** Integrates with the **Gemini API** to analyze the problem you just solved and recommend 8-10 "Similar Problems" to reinforce the concept.
* **📝 Dynamic Quiz Generator:** Moves beyond static questions by generating context-aware quizzes based on your solved problem history.
* **🔥 Streak Tracking & Analytics:** Gamifies consistency with daily streak tracking and visual progress charts (via Recharts).
* **🔐 Secure Authentication:** robust JWT/Basic authentication using **Spring Security** with BCrypt password encoding.
* **📧 Email Notifications:** Automated emails for password resets and reminders using Gmail SMTP.
* **🎨 Modern UI:** A responsive, polished interface built with **React**, **Tailwind CSS**, and **Shadcn UI**.

---

## 🏗️ Architecture

The project follows a **Client-Server Microservices-like Architecture**:

* **Frontend:** Single Page Application (SPA) built with Vite + React + TypeScript.
* **Backend:** RESTful API built with Spring Boot (Java 21).
* **Database:** PostgreSQL for persistent data storage.
* **External Services:** Cloudinary (Image Storage), Google Gemini (AI), Gmail (SMTP).

---

## 🛠️ Tech Stack

### **Frontend (Client)**
* **Framework:** React 18 with Vite
* **Language:** TypeScript
* **Styling:** Tailwind CSS, Shadcn UI
* **State Management:** TanStack Query (React Query)
* **HTTP Client:** Axios
* **Visualization:** Recharts, Framer Motion

### **Backend (Server)**
* **Framework:** Spring Boot 3.4.3
* **Language:** Java 21
* **Security:** Spring Security (CORS configured for frontend integration)
* **Database:** PostgreSQL (Spring Data JPA)
* **Tools:** Maven, Lombok, Java Dotenv

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
* Java JDK 21+
* Node.js & npm
* PostgreSQL installed and running
* Google Gemini API Key
* Cloudinary Account

### 1. Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/harshit-pro/dsa_tracker_quiz.git](https://github.com/harshit-pro/dsa_tracker_quiz.git)
    cd backend-dsa-main
    ```

2.  **Configure Environment Variables:**
    Create a `.env` file or update `application.properties` with your credentials:
    ```properties
    # Database Configuration
    DB_URL=jdbc:postgresql://localhost:5432/your_db_name
    DB_USERNAME=your_db_user
    DB_PASSWORD=your_db_password

    # AI Configuration
    GEMINI_API_KEY=your_gemini_api_key

    # Cloudinary (Image Uploads)
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret

    # Email Service
    MAIL_USERNAME=your_email@gmail.com
    MAIL_PASSWORD=your_app_password

    # Frontend URL (CORS)
    ALLOWED_ORIGINS=http://localhost:5173
    ```

3.  **Run the Application:**
    ```bash
    ./mvnw spring-boot:run
    ```
    The backend will start on `http://localhost:8080`.

### 2. Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend-dsa-main
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Start the Development Server:**
    ```bash
    npm run dev
    ```
    The frontend will start on `http://localhost:5173`.

---

## 📸 Screenshots

*(Add screenshots of your Dashboard, Problem Page, and Quiz Interface here)*

| Dashboard | AI Recommendations |
|:---------:|:------------------:|
<img width="1458" height="806" alt="image" src="https://github.com/user-attachments/assets/ff0253d4-c14f-4ebc-9be9-0f4f20ce19c3" />


---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📧 Contact

**Harshit Mishra** - [GitHub Profile](https://github.com/harshit-pro)

Project Link: [https://github.com/harshit-pro/dsa_tracker_quiz](https://github.com/harshit-pro/dsa_tracker_quiz)
