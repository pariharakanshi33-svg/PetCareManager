# PetCareManager 🐾

PetCareManager is a comprehensive, full-stack responsive web application designed to help pet owners manage their pet's daily care routines, tasks, and well-being. Built with modern web technologies and a beautiful, engaging user interface, it provides everything a pet parent needs in one centralized dashboard.

## 🌟 Key Features

* **AI Care Insights**: A smart suggestion system that generates highly personalized care recommendations based on your pet's specific profile—including their **age**, **breed**, **weight**, and **gender**. It cross-references public datasets (The Dog API / The Cat API, and custom bird datasets) and live weather data to give actionable advice (e.g., specific diets, grooming needs, heat sensitivity warnings).
* **Smart Dashboard**: A pastel-themed, card-based interface that provides an at-a-glance view of your pets and their daily tasks.
* **Reminders & Task Management**: Easily add, edit, and keep track of essential duties such as feeding, walking, giving medication, or grooming.
* **Activity Logs**: Keep a persistent history of completed tasks to maintain a continuous care record.
* **Offline-Ready Fallbacks**: Robust error handling ensures that even if external APIs require authentication or are rate-limited, the application degrades gracefully to use high-quality local fallback data for uninterrupted functionality.

## 🛠️ Technology Stack

* **Framework:** [Next.js](https://nextjs.org/) (React)
* **Styling:** Tailwind CSS (Vanilla CSS & utility classes for a modern aesthetic)
* **Icons:** [Lucide React](https://lucide.dev/)
* **State Management:** React Hooks and `localStorage` for robust, fast client-side persistence

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone git@github.com:pariharakanshi33-svg/PetCareManager.git
   cd PetCareManager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open the App:** Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 🧠 How the AI Insights Work

When you add a pet and input their details:
1. **Age**: Differentiates between puppies/kittens (suggesting frequent play) and seniors (suggesting joint care).
2. **Weight**: Tracks and suggests calorie adjustments depending on whether the pet is a small or large breed.
3. **Breed & Environment**: Matches the breed against real data to determine energy levels and grooming needs, and warns about heat sensitivity based on live weather data for breeds like Bulldogs or Pugs.
4. **Gender**: Tailors specific health pointers for male or female pets.

---

*This project was developed to provide an intuitive, feature-rich pet management solution with modern, dynamic web design principles.*
