import avatarImg from '../assets/formal.jpeg';

export const PORTFOLIO_DATA = {
  about: {
    name: "Umer Khalil",
    role: "Aspiring ML Engineer | Data Science Graduate",
    bio: "Passionate about building predictive models and discovering patterns in complex datasets. I specialize in classical machine learning algorithms including supervised and unsupervised learning, focusing on clear, actionable data insights.",
    email: "khalilumer92@gmail.com",
    location: "Islamabad, Pakistan",
    avatar: avatarImg,
    social: {
      github: "https://github.com/umerr101",
      linkedin: "https://www.linkedin.com/in/umer-khalil-213a20282/",
      twitter: "https://x.com/umerkxn"
    }
  },
  projects: [
    {
      "id": "1",
      "title": "Market Insights Engine",
      "description": "Implemented a comprehensive customer segmentation system using K-Means clustering to identify high-value consumer groups from transactional data.",
      "image": "https://plus.unsplash.com/premium_photo-1661726895242-600b8f3fb00b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "tags": [
        "Python",
        "Scikit-learn",
        "Pandas",
        "Matplotlib"
      ],
      "link": "#"
    },
    {
      "id": "2",
      "title": "Lending Risk Classifier",
      "description": "Developed a binary classification model using Logistic Regression and Random Forests to predict loan default probability with 92% sensitivity.",
      "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000",
      "tags": [
        "Classification",
        "Random Forest",
        "Evaluation Metrics"
      ],
      "link": "#"
    },
    {
      "id": "3",
      "title": "Urban Price Predictor",
      "description": "A multivariate regression model to forecast residential property values based on historical urban data and location metrics.",
      "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000",
      "tags": [
        "Regression",
        "Data Cleaning",
        "NumPy",
        "Seaborn"
      ],
      "link": "#"
    }
  ],
  skills: [
    {
      "category": "ML Fundamental",
      "items": [
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Statistical Modeling",
        "Linear Algebra"
      ]
    },
    {
      "category": "Data Science",
      "items": [
        "Data Cleaning",
        "Feature Engineering",
        "Exploratory Data Analysis (EDA)",
        "SQL"
      ]
    },
    {
      "category": "Core Tools",
      "items": [
        "Python",
        "Git",
        "Jupyter Notebooks",
        "Docker",
        "Linux Shell"
      ]
    }
  ],
  education: [
    {
      "id": "1",
      "school": "Shaheed Zulfiqar Ali Bhutto Institute of Science and Technology",
      "degree": "Bachelor of Computer Science (BCompSc), Artificial intelligence",
      "period": "2023-2027 (expected)",
      "description": "Focused on core CS fundamentals and specialized tracks in AI and Machine Learning."
    },
    {
      "id": "2",
      "school": "roots international schools",
      "degree": "Computer science",
      "period": "2018-2020",
      "description": "High school education with a focus on computer science and natural sciences."
    }
  ]
};
