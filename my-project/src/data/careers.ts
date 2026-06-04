export interface SkillRequirement {
  name: string;
  requiredLevel: number; // 1 to 5
  category: 'technical' | 'soft' | 'tool';
}

export interface RoadmapMilestone {
  phase: number;
  title: string;
  duration: string;
  description: string;
  topics: string[];
  resources: { name: string; type: 'Course' | 'Documentation' | 'Book' | 'Practice'; url: string }[];
}

export interface ProjectSuggestion {
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  keywords: string[];
}

export interface InterviewQuestion {
  question: string;
  category: 'Technical' | 'Behavioral' | 'System Design';
  idealKeywords: string[];
  hints: string[];
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  salaryRange: string;
  marketDemand: 'Moderate' | 'High' | 'Very High' | 'Exponential';
  typicalDay: string[];
  coreSkills: SkillRequirement[];
  interestWeights: {
    coding: number;       // 0 to 10
    analytical: number;   // 0 to 10
    communication: number;// 0 to 10
    hardware: number;     // 0 to 10
    research: number;     // 0 to 10
    design: number;       // 0 to 10
    management: number;   // 0 to 10
  };
  roadmap: RoadmapMilestone[];
  projects: ProjectSuggestion[];
  interviewQuestions: InterviewQuestion[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    description: 'Builds and maintains both the frontend (user interface) and backend (server, database) of web applications. High demand in startups and tech companies alike.',
    salaryRange: '₹6L - ₹22L+ per annum',
    marketDemand: 'Very High',
    typicalDay: [
      'Designing and developing APIs and database schemas',
      'Implementing UI components and responsive layouts',
      'Debugging full stack integration issues',
      'Code reviews and sprint planning meetings'
    ],
    coreSkills: [
      { name: 'HTML/CSS/JavaScript', requiredLevel: 5, category: 'technical' },
      { name: 'React / Frontend Frameworks', requiredLevel: 4, category: 'technical' },
      { name: 'Node.js / Express / Backend API', requiredLevel: 4, category: 'technical' },
      { name: 'Databases (SQL & NoSQL)', requiredLevel: 4, category: 'technical' },
      { name: 'Git & Version Control', requiredLevel: 4, category: 'tool' },
      { name: 'Problem Solving', requiredLevel: 4, category: 'soft' },
      { name: 'Team Collaboration', requiredLevel: 4, category: 'soft' }
    ],
    interestWeights: {
      coding: 9,
      analytical: 7,
      communication: 6,
      hardware: 1,
      research: 3,
      design: 7,
      management: 4
    },
    roadmap: [
      {
        phase: 1,
        title: 'Frontend Foundations',
        duration: '2-3 Months',
        description: 'Master the core building blocks of the web and dynamic user interfaces.',
        topics: ['HTML5 Semantic Structure & Responsive Layouts', 'CSS3 Grid, Flexbox, & Preprocessors', 'Modern JavaScript (ES6+, DOM, Fetch API)', 'Git basics & GitHub repository management'],
        resources: [
          { name: 'MDN Web Docs - JS', type: 'Documentation', url: 'https://developer.mozilla.org/' },
          { name: 'javascript.info', type: 'Book', url: 'https://javascript.info/' },
          { name: 'Frontend Mentor (Practice)', type: 'Practice', url: 'https://www.frontendmentor.io/' }
        ]
      },
      {
        phase: 2,
        title: 'Frontend Framework & State',
        duration: '2 Months',
        description: 'Learn to build modular, component-driven applications with robust states.',
        topics: ['React Components, Props & Hooks (useState, useEffect)', 'State Management (Redux Toolkit or Context API)', 'Routing (React Router) & Form validations', 'Styling libraries (TailwindCSS/CSS Modules)'],
        resources: [
          { name: 'Official React Documentation', type: 'Documentation', url: 'https://react.dev/' },
          { name: 'React Course by freeCodeCamp', type: 'Course', url: 'https://www.youtube.com/c/Freecodecamp' }
        ]
      },
      {
        phase: 3,
        title: 'Backend, Databases & APIs',
        duration: '3 Months',
        description: 'Understand how servers operate, how to model data, and how to write scalable APIs.',
        topics: ['Node.js runtime & Express.js framework', 'RESTful API Design & HTTP status codes', 'Relational Databases (PostgreSQL) & ORMs (Prisma)', 'Non-relational Databases (MongoDB/Mongoose)', 'User Authentication (JWT, bcrypt, OAuth)'],
        resources: [
          { name: 'Node.js Guides', type: 'Documentation', url: 'https://nodejs.org/' },
          { name: 'Full Stack Open - Univ. of Helsinki', type: 'Course', url: 'https://fullstackopen.com/en/' }
        ]
      },
      {
        phase: 4,
        title: 'Deployment & System Basics',
        duration: '1-2 Months',
        description: 'Deploy your applications, implement CI/CD, and practice technical interview questions.',
        topics: ['Docker containers for local setup', 'Hosting (Render, Vercel, AWS ECS/S3)', 'Basic system design: caching, load balancers, rate limiting', 'Data structures & algorithms (Arrays, Strings, HashMaps)'],
        resources: [
          { name: 'Docker Curriculum', type: 'Documentation', url: 'https://docker-curriculum.com/' },
          { name: 'Road To Fullstack Roadmap', type: 'Documentation', url: 'https://roadmap.sh/full-stack' }
        ]
      }
    ],
    projects: [
      {
        name: 'Collaborative Kanban Task Board',
        description: 'A real-time project management dashboard with drag-and-drop tasks, sub-tasks, comments, and web sockets sync.',
        difficulty: 'Intermediate',
        keywords: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express', 'JWT']
      },
      {
        name: 'Full-Featured E-commerce Platform',
        description: 'Online store including product catalogs, searching/filtering, cart management, stripe checkout, and admin dashboard for inventory tracking.',
        difficulty: 'Advanced',
        keywords: ['React', 'Next.js', 'PostgreSQL', 'Stripe', 'Tailwind', 'Prisma']
      },
      {
        name: 'Personal Portfolio Website',
        description: 'A responsive portfolio site highlighting projects, resumes, and dynamic contact forms with clean styles.',
        difficulty: 'Beginner',
        keywords: ['HTML', 'CSS', 'JavaScript', 'EmailJS']
      }
    ],
    interviewQuestions: [
      {
        question: 'Explain the difference between client-side rendering (CSR) and server-side rendering (SSR). When would you choose one over the other?',
        category: 'Technical',
        idealKeywords: ['SEO', 'Initial load', 'Hydration', 'Next.js', 'FCP', 'Server side', 'Client bundle'],
        hints: [
          'Mention page load speed and First Contentful Paint (FCP).',
          'Discuss search engine indexing (SEO) advantages of server-side html rendering.',
          'Consider server cost versus client CPU load.'
        ]
      },
      {
        question: 'What is a RESTful API, and how do HTTP methods (GET, POST, PUT, DELETE) correlate to database operations?',
        category: 'Technical',
        idealKeywords: ['CRUD', 'Stateless', 'Payload', 'HTTP status codes', 'Idempotent', 'URI'],
        hints: [
          'Explain CRUD (Create, Read, Update, Delete).',
          'Describe statelessness and representation of resources.',
          'State which methods are idempotent (GET, PUT, DELETE) and which are not (POST).'
        ]
      },
      {
        question: 'Tell me about a time you had to deal with a merge conflict or collaborate with multiple devs on Git. How did you resolve it?',
        category: 'Behavioral',
        idealKeywords: ['Rebase', 'Merge', 'Communication', 'Pull Request', 'Branching strategy', 'Conflict resolution'],
        hints: [
          'Use the STAR method (Situation, Task, Action, Result).',
          'Emphasize talking to the coworker who wrote the conflicting lines instead of blindly overwriting.'
        ]
      }
    ]
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning Engineer',
    description: 'Designs, develops, and deploys predictive models, deep learning networks, and natural language systems to automate complex decision-making processes.',
    salaryRange: '₹8L - ₹26L+ per annum',
    marketDemand: 'Exponential',
    typicalDay: [
      'Cleaning and engineering features from large datasets',
      'Training neural networks and tuning hyperparameters',
      'Deploying models as microservices via API endpoints',
      'Reading research papers to implement state-of-the-art algorithms'
    ],
    coreSkills: [
      { name: 'Python Programming', requiredLevel: 5, category: 'technical' },
      { name: 'Linear Algebra & Calculus', requiredLevel: 4, category: 'technical' },
      { name: 'Probability & Statistics', requiredLevel: 5, category: 'technical' },
      { name: 'ML Frameworks (PyTorch/Scikit-learn)', requiredLevel: 4, category: 'technical' },
      { name: 'Data Visualization & Wrangling (Pandas/NumPy)', requiredLevel: 4, category: 'technical' },
      { name: 'Research Skill & Analytical Thinking', requiredLevel: 5, category: 'soft' }
    ],
    interestWeights: {
      coding: 8,
      analytical: 10,
      communication: 5,
      hardware: 2,
      research: 9,
      design: 3,
      management: 3
    },
    roadmap: [
      {
        phase: 1,
        title: 'Math & Coding Fundamentals',
        duration: '3 Months',
        description: 'Build a rigorous base in high-dimensional mathematics and data manipulation.',
        topics: ['Linear Algebra (Matrix operations, Eigenvalues)', 'Multivariable Calculus (Gradients, partial derivatives)', 'Probability distributions & statistical significance', 'Advanced Python (OOP, NumPy, Pandas, Matplotlib)'],
        resources: [
          { name: 'MIT 18.06 Linear Algebra', type: 'Course', url: 'https://ocw.mit.edu/' },
          { name: 'StatQuest with Josh Starmer', type: 'Practice', url: 'https://statquest.org/' }
        ]
      },
      {
        phase: 2,
        title: 'Classical Machine Learning',
        duration: '2 Months',
        description: 'Understand core mathematical formulations of machine learning algorithms.',
        topics: ['Regression algorithms (Linear, Logistic, Ridge)', 'Classification (SVMs, Decision Trees, Random Forests)', 'Clustering (K-Means, Hierarchical, DBSCAN)', 'Feature engineering & Cross-Validation (Scikit-Learn)'],
        resources: [
          { name: 'Andrew Ng\'s Machine Learning Specialization', type: 'Course', url: 'https://www.coursera.org/' },
          { name: 'Introduction to Statistical Learning (ISLR)', type: 'Book', url: 'https://www.statlearning.com/' }
        ]
      },
      {
        phase: 3,
        title: 'Deep Learning & Neural Networks',
        duration: '3 Months',
        description: 'Dive deep into connectionist models, gradient descent, and high-level PyTorch frameworks.',
        topics: ['Feedforward networks & Backpropagation math', 'Convolutional Neural Networks (CNNs) for vision', 'Recurrent Neural Networks (RNNs) & LSTMs', 'Transformers & Attention Mechanisms (Hugging Face)', 'Deep Learning frameworks (PyTorch or TensorFlow)'],
        resources: [
          { name: 'Deep Learning Specialization (Andrew Ng)', type: 'Course', url: 'https://www.deeplearning.ai/' },
          { name: 'PyTorch Tutorials', type: 'Documentation', url: 'https://pytorch.org/tutorials/' }
        ]
      },
      {
        phase: 4,
        title: 'MLOps & Model Deployment',
        duration: '2 Months',
        description: 'Bring models out of Jupyter notebooks and scale them for production services.',
        topics: ['API creation (FastAPI, Flask) for model serving', 'Model quantization & optimization', 'Docker packaging & cloud deployment (AWS SageMaker/GCP AI Platform)', 'MLflow or Weights & Biases for experiment tracking'],
        resources: [
          { name: 'Made With ML (MLOps roadmap)', type: 'Documentation', url: 'https://madewithml.com/' }
        ]
      }
    ],
    projects: [
      {
        name: 'Crop Disease Classification Web App',
        description: 'A web app leveraging a customized ResNet convolutional neural network to classify crop diseases from uploaded leaf images in real-time.',
        difficulty: 'Intermediate',
        keywords: ['Python', 'PyTorch', 'FastAPI', 'CNN', 'Docker', 'React']
      },
      {
        name: 'Semantic Text Search & Summarization Engine',
        description: 'Uses sentence transformer embeddings, vector search indexes (FAISS/Pinecone), and LLM API to search and summarize custom corporate PDFs.',
        difficulty: 'Advanced',
        keywords: ['Python', 'HuggingFace', 'Pinecone', 'LangChain', 'FastAPI', 'RAG']
      },
      {
        name: 'Housing Price Predictor',
        description: 'A regression engine analyzing housing data, performing data cleaning, correlation testing, and evaluating multiple Scikit-learn algorithms.',
        difficulty: 'Beginner',
        keywords: ['Python', 'Jupyter', 'Pandas', 'Scikit-Learn', 'Linear Regression']
      }
    ],
    interviewQuestions: [
      {
        question: 'Explain what overfitting is and details of 3 distinct methods you would use to prevent it in deep learning.',
        category: 'Technical',
        idealKeywords: ['Overfitting', 'Regularization', 'L1/L2', 'Dropout', 'Early stopping', 'Data augmentation', 'Validation loss'],
        hints: [
          'Overfitting occurs when a model learns noise in the training set.',
          'Mention regularization techniques like L1 (Lasso) and L2 (Ridge).',
          'Highlight neural network dropouts, early stopping based on validation metrics, or generating synthetic data.'
        ]
      },
      {
        question: 'What is the vanishing gradient problem, and how do activation functions like ReLU or architectures like ResNets alleviate it?',
        category: 'Technical',
        idealKeywords: ['Vanishing gradient', 'Chain rule', 'Sigmoid', 'ReLU', 'Residual connections', 'Skip connections', 'Backpropagation'],
        hints: [
          'Recall how the chain rule multiplies fractions under Sigmoid/Tanh derivatives.',
          'Describe how ReLU preserves gradients for positive values (constant slope = 1).',
          'Explain skip connections in ResNets bypassing layers to flow gradient directly.'
        ]
      },
      {
        question: 'Describe a situation where your ML model performed poorly in validation despite high training accuracy. What steps did you take?',
        category: 'Behavioral',
        idealKeywords: ['Data leakage', 'Data drift', 'Cross validation', 'Class imbalance', 'Confusion matrix'],
        hints: [
          'Discuss checking for data leakage (using testing features in training).',
          'Discuss class imbalances, and metric selections (using F1-score/ROC-AUC instead of raw accuracy).'
        ]
      }
    ]
  },
  {
    id: 'datascientist',
    title: 'Data Scientist / Business Analyst',
    description: 'Bridges business goals and raw data. Applies statistical modeling, data visualization, and exploratory analysis to extract insights and drive strategy.',
    salaryRange: '₹5L - ₹18L+ per annum',
    marketDemand: 'High',
    typicalDay: [
      'Extracting metrics from SQL warehouses using complex joins',
      'Running exploratory data analysis (EDA) to find user patterns',
      'Building automated business intelligence (BI) dashboards',
      'Presenting analytical summaries and data narratives to product stakeholders'
    ],
    coreSkills: [
      { name: 'SQL Querying', requiredLevel: 5, category: 'technical' },
      { name: 'Python / R Data Stack', requiredLevel: 4, category: 'technical' },
      { name: 'Statistics & Hypothesis Testing', requiredLevel: 4, category: 'technical' },
      { name: 'BI Tools (Tableau / PowerBI)', requiredLevel: 4, category: 'tool' },
      { name: 'Data Visualization & Storytelling', requiredLevel: 5, category: 'soft' },
      { name: 'Business Acumen', requiredLevel: 4, category: 'soft' }
    ],
    interestWeights: {
      coding: 5,
      analytical: 9,
      communication: 8,
      hardware: 1,
      research: 5,
      design: 5,
      management: 6
    },
    roadmap: [
      {
        phase: 1,
        title: 'SQL & Database Manipulation',
        duration: '1-2 Months',
        description: 'Master data retrieval, warehousing concepts, and advanced querying.',
        topics: ['Relational database theory & SQL syntax', 'Subqueries, CTEs (Common Table Expressions), Window functions', 'Joins, Indexing, and Query optimization', 'Extract, Transform, Load (ETL) pipeline basics'],
        resources: [
          { name: 'SQLBolt (Interactive lessons)', type: 'Practice', url: 'https://sqlbolt.com/' },
          { name: 'LeetCode Database Challenges', type: 'Practice', url: 'https://leetcode.com/problemset/database/' }
        ]
      },
      {
        phase: 2,
        title: 'Statistical Foundations',
        duration: '2 Months',
        description: 'Understand metrics, distributions, and scientific testing protocols.',
        topics: ['Descriptive and Inferential statistics', 'Hypothesis testing (p-values, t-tests, ANOVA, Chi-Square)', 'A/B Testing design and sample size calculation', 'Correlation vs. Causation, linear regressions'],
        resources: [
          { name: 'Khan Academy Statistics & Probability', type: 'Course', url: 'https://www.khanacademy.org/' },
          { name: 'Think Stats', type: 'Book', url: 'https://greenteapress.com/wp/think-stats-2e/' }
        ]
      },
      {
        phase: 3,
        title: 'Exploratory Data Analysis & Viz',
        duration: '2 Months',
        description: 'Learn to manipulate large datasets and visualize trends using code.',
        topics: ['Pandas, NumPy, and Scipy data tools', 'Visualization libraries (Seaborn, Plotly, Matplotlib)', 'Handling missing values, outlier detection, data normalization', 'Time-series analysis and forecasting models'],
        resources: [
          { name: 'Kaggle Learn - Pandas & Data Viz', type: 'Practice', url: 'https://www.kaggle.com/learn' }
        ]
      },
      {
        phase: 4,
        title: 'Business Intelligence & Storytelling',
        duration: '2 Months',
        description: 'Translate code visualizations into automated dashboards and business actions.',
        topics: ['BI dashboard architecture (Tableau or Power BI)', 'KPI metric definitions and retention analysis', 'Constructing data narratives for non-technical leadership', 'Presenting slide decks with clear data-driven decisions'],
        resources: [
          { name: 'Tableau Student Training', type: 'Course', url: 'https://www.tableau.com/academic/students' }
        ]
      }
    ],
    projects: [
      {
        name: 'SaaS App User Retention Analysis',
        description: 'A comprehensive cohort and funnel analysis of user login patterns, identifying drop-off points and recommending pricing pivots.',
        difficulty: 'Intermediate',
        keywords: ['SQL', 'Python', 'Pandas', 'Seaborn', 'Cohort Analysis']
      },
      {
        name: 'Company Revenue PowerBI Dashboard',
        description: 'Interactive dashboard aggregating multi-regional sales records, tracking dynamic KPIs, profit margins, and monthly progress.',
        difficulty: 'Beginner',
        keywords: ['PowerBI', 'SQL', 'Data Modeling', 'DAX']
      },
      {
        name: 'A/B Test Evaluation Engine',
        description: 'A statistical calculator analyzing conversion logs of two page layouts, calculating statistical power, and checking p-value significance.',
        difficulty: 'Intermediate',
        keywords: ['Python', 'Statsmodels', 'Hypothesis Testing', 'Streamlit']
      }
    ],
    interviewQuestions: [
      {
        question: 'Explain what a p-value represents in layperson terms. How do you design an A/B test for a new checkout button color?',
        category: 'Technical',
        idealKeywords: ['Null hypothesis', 'Statistical significance', 'Alpha', 'Sample size', 'Conversion rate', 'Randomization'],
        hints: [
          'Define the null hypothesis (color makes no difference).',
          'A p-value is the probability of seeing this conversion difference by pure random chance.',
          'Explain random assignment, tracking metrics (click-through rate), and calculating required sample size to avoid false results.'
        ]
      },
      {
        question: 'What is a SQL Window Function? How does it differ from a GROUP BY query?',
        category: 'Technical',
        idealKeywords: ['OVER', 'Partition', 'Row number', 'Aggregate', 'Analytical query'],
        hints: [
          'Group By merges multiple matching rows into a single summary row.',
          'Window functions calculate aggregate values over a partition of rows but keep individual rows intact.',
          'Provide syntax example like: `ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC)`.'
        ]
      },
      {
        question: 'How do you communicate a drop in product conversion to executive leadership when the cause is highly complex and technical?',
        category: 'Behavioral',
        idealKeywords: ['Storytelling', 'Actionable', 'Executive summary', 'Clarity', 'Root cause'],
        hints: [
          'Focus on business impact first (revenue, users affected).',
          'Use clear analogies rather than raw DB queries or code snippets.',
          'Propose clear next steps or options to fix the issue.'
        ]
      }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud Engineer',
    description: 'Optimizes software delivery. Sets up continuous integration, maintains cloud architecture, monitors infrastructure health, and manages server scaling.',
    salaryRange: '₹7L - ₹24L+ per annum',
    marketDemand: 'Very High',
    typicalDay: [
      'Configuring Infrastructure-as-Code scripts (Terraform)',
      'Writing CI/CD build pipelines (GitHub Actions/Jenkins)',
      'Orchestrating container setups on Kubernetes clusters',
      'Investigating server latency spikes via log tracing'
    ],
    coreSkills: [
      { name: 'Linux Commands & Shell Scripting', requiredLevel: 5, category: 'technical' },
      { name: 'Docker Containers', requiredLevel: 5, category: 'tool' },
      { name: 'CI/CD Pipeline Configurations', requiredLevel: 4, category: 'technical' },
      { name: 'Cloud Provider (AWS/GCP/Azure)', requiredLevel: 4, category: 'tool' },
      { name: 'Infrastructure as Code (Terraform)', requiredLevel: 4, category: 'tool' },
      { name: 'Troubleshooting & Reliability', requiredLevel: 5, category: 'soft' }
    ],
    interestWeights: {
      coding: 7,
      analytical: 8,
      communication: 6,
      hardware: 3,
      research: 3,
      design: 2,
      management: 5
    },
    roadmap: [
      {
        phase: 1,
        title: 'Linux Admin & Bash Scripting',
        duration: '2 Months',
        description: 'Acquire system admin skills and scripting capability for automatic setups.',
        topics: ['Linux directory structure and file permissions', 'Core terminal commands (grep, sed, awk, find)', 'Bash scripting for automated backups or log scraping', 'Network basics: SSH, DNS, Ports, TCP/IP, IP routing'],
        resources: [
          { name: 'Linux Journey', type: 'Documentation', url: 'https://linuxjourney.com/' },
          { name: 'OverTheWire: Bandit (Wargame)', type: 'Practice', url: 'https://overthewire.org/wargames/bandit/' }
        ]
      },
      {
        phase: 2,
        title: 'Containerization & Docker',
        duration: '2 Months',
        description: 'Isolate software environments to ensure smooth runtime across servers.',
        topics: ['Writing Dockerfiles & multi-stage builds', 'Docker image layers, tagging, and registry uploads', 'Managing container volumes and virtual networks', 'Docker Compose configurations for multi-service stacks'],
        resources: [
          { name: 'Docker Docs', type: 'Documentation', url: 'https://docs.docker.com/' },
          { name: 'Docker Handbook by FCC', type: 'Course', url: 'https://www.youtube.com/' }
        ]
      },
      {
        phase: 3,
        title: 'CI/CD Pipelines & Cloud Architecture',
        duration: '2-3 Months',
        description: 'Automate code builds and master basic deployment patterns in the cloud.',
        topics: ['GitHub Actions or GitLab CI scripting', 'Unit test integration & linting checks in builds', 'Cloud services: VM instances (EC2), Storage (S3), IAM policies', 'Load balancers, VPC subnets, and security groups'],
        resources: [
          { name: 'AWS Skill Builder', type: 'Course', url: 'https://skillbuilder.aws/' },
          { name: 'GitHub Actions Documentation', type: 'Documentation', url: 'https://docs.github.com/en/actions' }
        ]
      },
      {
        phase: 4,
        title: 'Infrastructure as Code & K8s',
        duration: '3 Months',
        description: 'Write infrastructure in configuration files and handle clustered orchestrations.',
        topics: ['Terraform declarations & state file management', 'Kubernetes architecture: Pods, Services, Deployments, Ingress', 'System metrics gathering (Prometheus & Grafana)', 'Log aggregation (ELK stack)'],
        resources: [
          { name: 'HashiCorp Learn (Terraform)', type: 'Practice', url: 'https://developer.hashicorp.com/terraform' },
          { name: 'Kubernetes Interactive tutorials', type: 'Practice', url: 'https://kubernetes.io/docs/tutorials/' }
        ]
      }
    ],
    projects: [
      {
        name: 'Automated CI/CD Web Pipeline',
        description: 'Configuring a pipeline that automatically runs Jest tests, lints JS files, builds a Docker image on push, and deploys it to AWS EC2.',
        difficulty: 'Intermediate',
        keywords: ['GitHub Actions', 'Docker', 'AWS EC2', 'Docker Hub', 'Shell Script']
      },
      {
        name: 'Multi-service Infrastructure with Terraform',
        description: 'Declares AWS VPC, private/public subnets, load balancer, and RDS instance inside clean Terraform configs, spinning them up instantly.',
        difficulty: 'Advanced',
        keywords: ['Terraform', 'AWS VPC', 'AWS RDS', 'AWS ALB', 'Cloud Security']
      },
      {
        name: 'System Logs Parser Cronjob',
        description: 'Bash utility scanning system logs every hour to count failed logins, sending Slack webhook warnings on anomalies.',
        difficulty: 'Beginner',
        keywords: ['Bash', 'Cron', 'Linux', 'Slack Webhook', 'Grep']
      }
    ],
    interviewQuestions: [
      {
        question: 'Explain what happens during a Docker multi-stage build. What are the main benefits of using it?',
        category: 'Technical',
        idealKeywords: ['Size reduction', 'Security', 'Build stages', 'Artifacts', 'Distroless', 'Cached layers'],
        hints: [
          'Explain separating the build environment (heavy tools) from execution environment (compiled binary only).',
          'Describe the resulting reduction in final production image size.',
          'Emphasize the security benefits of removing dev-dependencies from deployment.'
        ]
      },
      {
        question: 'What is Infrastructure as Code (IaC)? How does Terraform maintain state, and how do you prevent state conflicts in teams?',
        category: 'Technical',
        idealKeywords: ['Idempotency', 'State file', 'Locking', 'S3 backend', 'DynamoDB', 'Git tracking'],
        hints: [
          'Define IaC as managing VMs/databases via config files.',
          'Describe the `terraform.tfstate` file mapping real resources to config declarations.',
          'Highlight remote backends (like AWS S3) combined with state locking (via DynamoDB) to block duplicate updates.'
        ]
      },
      {
        question: 'A production website has crashed due to high CPU load. How do you troubleshoot this event?',
        category: 'Behavioral',
        idealKeywords: ['Log inspection', 'Metrics', 'Top/htop', 'Rollback', 'Load balancer', 'Root cause'],
        hints: [
          'Explain first checking the load balancer status and server metrics (CPU, RAM).',
          'Mention running `top`/`htop` on the server or looking at server logs (tail log file).',
          'Prioritize restoring service (reboot, scaling) over deep debugging, then doing root cause analysis.'
        ]
      }
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Analyst',
    description: 'Secures networks, systems, and applications from cyber threats. Conducts penetration testing, scans for vulnerabilities, and monitors security logs.',
    salaryRange: '₹6L - ₹20L+ per annum',
    marketDemand: 'High',
    typicalDay: [
      'Running vulnerability scans on corporate systems',
      'Configuring firewalls and access control lists',
      'Analyzing network traffic logs for intrusion patterns',
      'Assessing codebases for security vulnerabilities (Snyk/OWASP)'
    ],
    coreSkills: [
      { name: 'Networking & Protocols', requiredLevel: 5, category: 'technical' },
      { name: 'Cryptography & Hashing', requiredLevel: 4, category: 'technical' },
      { name: 'Security Tools (Nmap, Wireshark)', requiredLevel: 4, category: 'tool' },
      { name: 'Linux Security & Scripting', requiredLevel: 4, category: 'technical' },
      { name: 'Analytical Auditing', requiredLevel: 5, category: 'soft' },
      { name: 'Ethical Integrity', requiredLevel: 5, category: 'soft' }
    ],
    interestWeights: {
      coding: 6,
      analytical: 9,
      communication: 6,
      hardware: 4,
      research: 6,
      design: 1,
      management: 4
    },
    roadmap: [
      {
        phase: 1,
        title: 'Networking & OS Basics',
        duration: '2 Months',
        description: 'Understand how computers talk and how operating systems enforce permissions.',
        topics: ['TCP/IP Stack, Subnetting, Routing, DNS, DHCP', 'HTTP/S headers, cookies, and TLS handshake', 'Linux user accounts, file permissions, and process management', 'Windows registry and Active Directory concepts'],
        resources: [
          { name: 'CCNA Courses', type: 'Course', url: 'https://www.cisco.com/' },
          { name: 'TryHackMe (Pre-Security Path)', type: 'Practice', url: 'https://tryhackme.com/' }
        ]
      },
      {
        phase: 2,
        title: 'Vulnerability Analysis & Tools',
        duration: '2 Months',
        description: 'Learn to scan networks, dissect packets, and find configuration weak spots.',
        topics: ['Network scanning with Nmap, scanning switches and hosts', 'Packet analysis using Wireshark to locate cleartext data', 'OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, Auth issues)', 'Analyzing software dependencies for known CVEs'],
        resources: [
          { name: 'OWASP Top 10 Guide', type: 'Documentation', url: 'https://owasp.org/www-project-top-ten/' },
          { name: 'Wireshark Network Analysis', type: 'Book', url: 'https://www.wireshark.org/' }
        ]
      },
      {
        phase: 3,
        title: 'Defensive Security & Incident Response',
        duration: '3 Months',
        description: 'Set up defenses, trace suspicious activities, and perform basic digital forensics.',
        topics: ['Firewall configuration, IDS/IPS rules (Snort)', 'SIEM log ingestion and analysis (Splunk / Elastic Security)', 'Endpoint detection and response (EDR)', 'Cryptography: hashing, symmetric/asymmetric encryption, PKI'],
        resources: [
          { name: 'Splunk Fundamentals', type: 'Course', url: 'https://www.splunk.com/' },
          { name: 'Cryptography course by Stanford', type: 'Course', url: 'https://www.coursera.org/' }
        ]
      },
      {
        phase: 4,
        title: 'Penetration Testing & Auditing',
        duration: '2 Months',
        description: 'Perform authorized simulated attacks to test target systems defenses.',
        topics: ['Metasploit framework usage, privilege escalation', 'Web application penetration testing methodologies', 'Security auditing: writing reports with mitigation recommendations', 'Prep for certifications (Security+, CEH)'],
        resources: [
          { name: 'PortSwigger Web Security Academy', type: 'Practice', url: 'https://portswigger.net/web-security' }
        ]
      }
    ],
    projects: [
      {
        name: 'Web Penetration Testing Report',
        description: 'A structured audit of a mock vulnerable web application (like DVWA) documenting vulnerabilities like SQL injection and XSS with remediations.',
        difficulty: 'Intermediate',
        keywords: ['Burp Suite', 'SQL Injection', 'XSS', 'Penetration Testing', 'Report']
      },
      {
        name: 'Network Intrusion Detection System',
        description: 'Configuring a Snort agent to parse local network traffic, generating notifications on detection of port scanning or ping floods.',
        difficulty: 'Advanced',
        keywords: ['Snort', 'IDS', 'Linux', 'Network Security', 'Wireshark']
      },
      {
        name: 'Vulnerability Port Scanner',
        description: 'Python script using socket library to scan IP ranges, check open ports, and compare banners against a database of vulnerable software.',
        difficulty: 'Beginner',
        keywords: ['Python', 'Sockets', 'Network Scan', 'Banner Grabbing']
      }
    ],
    interviewQuestions: [
      {
        question: 'What is a SQL Injection (SQLi) attack? How does a developer prevent it in their web backend?',
        category: 'Technical',
        idealKeywords: ['SQL Injection', 'SQLi', 'Prepared statements', 'Parametrization', 'ORM', 'Sanitization', 'Escaping'],
        hints: [
          'Explain how unsanitized input is interpreted as database commands.',
          'Focus on prepared statements and parameterized queries.',
          'Discuss using modern ORMs (like Prisma or Mongoose) which handle parameters safely by default.'
        ]
      },
      {
        question: 'Explain the difference between symmetric and asymmetric encryption. When is each used in securing web traffic (HTTPS)?',
        category: 'Technical',
        idealKeywords: ['Symmetric', 'Asymmetric', 'Shared secret', 'Public key', 'Private key', 'TLS handshake', 'AES', 'RSA'],
        hints: [
          'Symmetric uses the same key to encrypt/decrypt (fast, needs secure transfer).',
          'Asymmetric uses public key to encrypt and private key to decrypt (slow, solves key exchange).',
          'In HTTPS, asymmetric is used to exchange a symmetric key during TLS handshake; symmetric is used to encrypt data packets thereafter.'
        ]
      },
      {
        question: 'How do you handle discovering a major security vulnerability in production right before a major release? Who do you alert?',
        category: 'Behavioral',
        idealKeywords: ['Responsible disclosure', 'Hotfix', 'Risk assessment', 'Collaboration', 'Incident reporting'],
        hints: [
          'Prioritize blocking the threat vector (disabling feature, firewall blocks).',
          'Report up the security chain and to project stakeholders instantly.',
          'Collaborate with developers to deploy a patch, minimizing release delay.'
        ]
      }
    ]
  },
  {
    id: 'productmanager',
    title: 'Technical Product Manager',
    description: 'Defines the "why", "what", and "when" of a product. Coordinates designers, engineers, and marketers to bring feature roadmaps to life.',
    salaryRange: '₹8L - ₹25L+ per annum',
    marketDemand: 'High',
    typicalDay: [
      'Writing Product Requirement Documents (PRDs)',
      'Analyzing user engagement statistics to map new features',
      'Aligning engineering backlogs and sizing tasks',
      'Communicating feature release status to marketing/leadership'
    ],
    coreSkills: [
      { name: 'Product Lifecycle Strategy', requiredLevel: 5, category: 'technical' },
      { name: 'UI/UX Design Concepts', requiredLevel: 4, category: 'technical' },
      { name: 'SQL & Data Analytics', requiredLevel: 3, category: 'tool' },
      { name: 'Project Management (Jira/Agile)', requiredLevel: 4, category: 'tool' },
      { name: 'Public Speaking & Presentation', requiredLevel: 5, category: 'soft' },
      { name: 'Conflict Negotiation', requiredLevel: 5, category: 'soft' }
    ],
    interestWeights: {
      coding: 3,
      analytical: 8,
      communication: 10,
      hardware: 1,
      research: 6,
      design: 7,
      management: 10
    },
    roadmap: [
      {
        phase: 1,
        title: 'Agile Framework & Project Basics',
        duration: '2 Months',
        description: 'Understand modern software lifecycle models and backlog management.',
        topics: ['Scrum and Kanban frameworks, sprint planning, and reviews', 'User story writing: mapping requirements to technical tasks', 'Jira or Trello board management', 'Familiarity with software release cycles (CI/CD, semantic versioning)'],
        resources: [
          { name: 'Scrum Alliance Guides', type: 'Documentation', url: 'https://www.scrumalliance.org/' },
          { name: 'Jira Software Training', type: 'Course', url: 'https://university.atlassian.com/' }
        ]
      },
      {
        phase: 2,
        title: 'UX/UI Foundations & User Research',
        duration: '2 Months',
        description: 'Learn user interviewing, design testing, and interactive prototyping.',
        topics: ['User personas, empathy maps, and user journey mapping', 'Wireframing interfaces using Figma or Balsamiq', 'Usability testing: gathering feedback on interface designs', 'Defining MVPs (Minimum Viable Products)'],
        resources: [
          { name: 'Figma Tutorials', type: 'Course', url: 'https://help.figma.com/' },
          { name: 'Don\'t Make Me Think by Steve Krug', type: 'Book', url: 'https://sensible.com/' }
        ]
      },
      {
        phase: 3,
        title: 'Data-driven Product Strategy',
        duration: '2 Months',
        description: 'Master analytical toolsets to track user engagement and define success metrics.',
        topics: ['Product metrics: DAU/MAU, conversion, retention, churn rate', 'Product analytics software (Mixpanel or Amplitude)', 'Basic SQL query structures to fetch conversion metrics', 'Setting up feature flag experiments (A/B testing)'],
        resources: [
          { name: 'Amplitude Academy', type: 'Course', url: 'https://academy.amplitude.com/' }
        ]
      },
      {
        phase: 4,
        title: 'Product Requirement Docs (PRDs) & Strategy',
        duration: '2 Months',
        description: 'Author extensive product descriptions and pitch concepts to senior leaders.',
        topics: ['Drafting detailed PRDs (Goals, Scope, User Flows, Release Criteria)', 'Roadmap visualization: balancing engineering effort and business impact', 'Competitive market analysis and pricing strategy', 'Public speaking and narrative pitching practice'],
        resources: [
          { name: 'Product School Resources', type: 'Documentation', url: 'https://productschool.com/' }
        ]
      }
    ],
    projects: [
      {
        name: 'Product Requirement Document (PRD)',
        description: 'A comprehensive PRD for a new feature in a popular web app, including wireframes, user stories, backend API scopes, and success KPIs.',
        difficulty: 'Intermediate',
        keywords: ['PRD', 'Figma', 'User Story', 'Jira', 'Agile']
      },
      {
        name: 'User Onboarding Optimization Case Study',
        description: 'Analyzing user drop-off in a sign-up flow, designing three screen changes, and mapping metrics to track onboarding success.',
        difficulty: 'Beginner',
        keywords: ['UX Flow', 'Amplitude', 'Case Study', 'A/B Testing']
      },
      {
        name: 'Interactive Figma Prototype',
        description: 'Designing a fully interactive clickable prototype for a mobile app, linking user profiles, dashboards, and settings.',
        difficulty: 'Intermediate',
        keywords: ['Figma', 'UX/UI Design', 'Wireframe', 'Interactive Prototype']
      }
    ],
    interviewQuestions: [
      {
        question: 'How do you prioritize features for a product roadmap when engineering is constrained and sales demands custom additions?',
        category: 'Behavioral',
        idealKeywords: ['RICE framework', 'Impact vs. Effort', 'Stakeholder alignment', 'MVP', 'Business value', 'Technical debt'],
        hints: [
          'Discuss frameworks like RICE (Reach, Impact, Confidence, Effort) or MoSCoW.',
          'Emphasize checking features against the core product vision.',
          'Highlight negotiating with sales: can we build a modular feature that satisfies multiple users, rather than one-off hacks?'
        ]
      },
      {
        question: 'A critical metric (like user sign-up conversion) dropped by 15% overnight. How would you investigate the root cause?',
        category: 'System Design',
        idealKeywords: ['Funnel analysis', 'Data segmentation', 'Bug report', 'Analytics logs', 'User testing', 'External factor'],
        hints: [
          'Verify if the drop is in tracking/analytics or actual database records first.',
          'Segment the drop-off data by browser, OS, region, or user type.',
          'Coordinate with engineering to check server logs for errors or new code deployments.'
        ]
      },
      {
        question: 'Tell me about a time you had to resolve a conflict between engineers who disagreed on a technical implementation.',
        category: 'Behavioral',
        idealKeywords: ['Collaboration', 'Empathy', 'Data-driven decision', 'Trade-offs', 'Alignment'],
        hints: [
          'Ask both sides to list trade-offs (scalability, build speed, maintenance).',
          'Refocus discussions on user experience metrics rather than architectural preference.'
        ]
      }
    ]
  },
  {
    id: 'embedded',
    title: 'Embedded Systems & IoT Engineer',
    description: 'Works at the intersection of software and hardware. Writes firmware for microcontrollers, designs circuit boards, and builds smart connected devices.',
    salaryRange: '₹5.5L - ₹19L+ per annum',
    marketDemand: 'High',
    typicalDay: [
      'Writing C/C++ firmware to interface with sensors via I2C/SPI',
      'Simulating or debugging electronic circuits on PCBs',
      'Optimizing memory usage and power cycles of microcontrollers',
      'Testing communication protocols (MQTT, Wi-Fi, BLE) for data transmission'
    ],
    coreSkills: [
      { name: 'C/C++ Programming', requiredLevel: 5, category: 'technical' },
      { name: 'Microcontrollers (Arduino, ESP32, STM32)', requiredLevel: 5, category: 'tool' },
      { name: 'Hardware Protocols (I2C, SPI, UART)', requiredLevel: 4, category: 'technical' },
      { name: 'PCB Design & Simulation (KiCad/Proteus)', requiredLevel: 4, category: 'tool' },
      { name: 'Debugging (Oscilloscope, Logic Analyzer)', requiredLevel: 4, category: 'tool' },
      { name: 'Physical Troubleshooting', requiredLevel: 5, category: 'soft' }
    ],
    interestWeights: {
      coding: 7,
      analytical: 9,
      communication: 4,
      hardware: 10,
      research: 6,
      design: 4,
      management: 2
    },
    roadmap: [
      {
        phase: 1,
        title: 'Electronics Fundamentals & C Programming',
        duration: '2 Months',
        description: 'Understand circuit laws and master C language features essential for bare-metal coding.',
        topics: ['Krichhoff\'s laws, resistors, capacitors, transistors, and diodes', 'Analog vs. Digital signals, basic op-amps', 'C pointers, structures, bitwise operations, memory allocation', 'Using multimeters to test voltage and continuity'],
        resources: [
          { name: 'All About Circuits (Tutorials)', type: 'Documentation', url: 'https://www.allaboutcircuits.com/' },
          { name: 'C Programming for Embedded Systems (Book)', type: 'Book', url: 'https://www.google.com/' }
        ]
      },
      {
        phase: 2,
        title: 'Microcontroller Architecture & Interfaces',
        duration: '3 Months',
        description: 'Program popular chips and interface with hardware modules using standard protocols.',
        topics: ['Microcontroller architectures (Harvard vs. Von Neumann, Registers)', 'GPIO, ADC/DAC conversions, and PWM signals', 'Serial communications: UART, I2C, SPI', 'Handling hardware interrupts and timer configurations'],
        resources: [
          { name: 'ESP32 Technical Reference', type: 'Documentation', url: 'https://www.espressif.com/' },
          { name: 'Arduino Learn Platform', type: 'Practice', url: 'https://www.arduino.cc/en/Guide' }
        ]
      },
      {
        phase: 3,
        title: 'IoT Connectivity & Protocols',
        duration: '2 Months',
        description: 'Send sensor metrics to the cloud using internet connectivity protocols.',
        topics: ['Wi-Fi & Bluetooth Low Energy (BLE) integration on ESP32', 'Lightweight protocols: MQTT, HTTP client requests, CoAP', 'Interfacing with IoT dashboards (Adafruit IO, ThingsBoard)', 'Low-power sleep cycles and battery management'],
        resources: [
          { name: 'Random Nerd Tutorials (ESP32 / IoT)', type: 'Practice', url: 'https://randomnerdtutorials.com/' }
        ]
      },
      {
        phase: 4,
        title: 'PCB Design & Real-time Systems',
        duration: '2-3 Months',
        description: 'Draw your own circuits, fabricate PCBs, and run Real-time Operating Systems.',
        topics: ['Schematic capture & board routing in KiCad', 'PCB manufacturing guidelines (Gerber files)', 'Real-Time Operating Systems (FreeRTOS) tasks & semaphores', 'Using logic analyzers and oscilloscopes to debug SPI signals'],
        resources: [
          { name: 'KiCad Getting Started Guide', type: 'Documentation', url: 'https://docs.kicad.org/' },
          { name: 'FreeRTOS Official Documentation', type: 'Documentation', url: 'https://www.freertos.org/' }
        ]
      }
    ],
    projects: [
      {
        name: 'ESP32 Smart Weather Station',
        description: 'A solar-powered IoT station reading temperature/humidity via I2C, displaying it on an OLED, sleeping to save energy, and uploading metrics to an MQTT cloud server.',
        difficulty: 'Intermediate',
        keywords: ['C++', 'ESP32', 'I2C', 'MQTT', 'Low Power', 'Arduino IDE']
      },
      {
        name: 'Custom Circuit Board (PCB) for Motor Control',
        description: 'Designing a KiCad schematic for a microcontroller board including motor drivers, voltage regulators, and signal filters, exporting layout for manufacturing.',
        difficulty: 'Advanced',
        keywords: ['KiCad', 'Schematics', 'PCB Routing', 'Motor Control', 'Altium']
      },
      {
        name: 'LED Blinking & Button ISR Router',
        description: 'An introductory microcontroller program using bare-metal register configs to configure a button interrupt that toggles an LED on click.',
        difficulty: 'Beginner',
        keywords: ['C', 'Registers', 'Interrupts', 'Timer', 'Arduino']
      }
    ],
    interviewQuestions: [
      {
        question: 'What is an interrupt service routine (ISR)? What are some critical constraints you must follow when writing one?',
        category: 'Technical',
        idealKeywords: ['ISR', 'Interrupt', 'Volatile', 'Non-blocking', 'No print', 'Register state', 'Short duration'],
        hints: [
          'An ISR is a function triggered automatically by hardware event, bypassing normal execution.',
          'Must be as fast and short as possible; do not do serial prints, delays, or heavy loops.',
          'Any variables modified in ISR and read in main loop must be declared as `volatile` to prevent compiler cache optimizations.'
        ]
      },
      {
        question: 'Compare I2C and SPI protocols. Detail pins required, transmission speeds, and master-slave configurations.',
        category: 'Technical',
        idealKeywords: ['I2C', 'SPI', 'SDA', 'SCL', 'MISO', 'MOSI', 'SS/CS', 'Full-duplex', 'Half-duplex', 'Addressing'],
        hints: [
          'I2C needs 2 wires (SDA, SCL), uses address-based slave targeting, half-duplex, slower.',
          'SPI needs 4 wires (MISO, MOSI, SCLK, CS/SS), uses chip select lines per slave, full-duplex, much faster.'
        ]
      },
      {
        question: 'Your micro-controller is crashing/resetting randomly in a field deploy. How do you approach debugging this physical hardware issue?',
        category: 'Behavioral',
        idealKeywords: ['Watchdog timer', 'Oscilloscope', 'Power supply noise', 'Stack overflow', 'Bypass capacitor'],
        hints: [
          'Verify if it is power fluctuations (add bypass capacitors, check voltage dips on oscilloscope).',
          'Check code bugs: stack overflow (out of RAM) or watchdog timer reset triggering.',
          'Implement boot diagnostics saving crash details to EEPROM for recovery inspection.'
        ]
      }
    ]
  },
  {
    id: 'higherstudies',
    title: 'Research & Higher Studies (GATE/MS/PhD)',
    description: 'Prepares for academic excellence, deep engineering specialization, or research positions in national labs and global universities. Focuses on writing papers and exams.',
    salaryRange: 'Stipend ₹31k (GATE) to ₹80k+ / MS abroad',
    marketDemand: 'High',
    typicalDay: [
      'Reading peer-reviewed research papers from IEEE / ACM',
      'Solving mathematical equations and proving computer theorems',
      'Writing research manuscripts and code prototypes for experiments',
      'Studying curriculum topics for GATE or GRE/TOEFL standard tests'
    ],
    coreSkills: [
      { name: 'Academic Mathematics & Theory', requiredLevel: 5, category: 'technical' },
      { name: 'Scientific Writing (LaTeX)', requiredLevel: 4, category: 'tool' },
      { name: 'Data Simulation & Python/Matlab', requiredLevel: 4, category: 'technical' },
      { name: 'Research Paper Analysis', requiredLevel: 5, category: 'technical' },
      { name: 'Curiosity & Persistence', requiredLevel: 5, category: 'soft' },
      { name: 'Public Speaking (Presentations)', requiredLevel: 4, category: 'soft' }
    ],
    interestWeights: {
      coding: 5,
      analytical: 10,
      communication: 7,
      hardware: 2,
      research: 10,
      design: 2,
      management: 3
    },
    roadmap: [
      {
        phase: 1,
        title: 'Core Academics & GATE Base',
        duration: '3-4 Months',
        description: 'Perfect your college core curriculum topics and practice standard derivations.',
        topics: ['Data Structures & Algorithms runtime analysis', 'Computer Architecture, cache designs, pipelines', 'Operating System schedules, paging, semaphore locks', 'Theory of Computation: automata, Turing machines, decidability'],
        resources: [
          { name: 'NPTEL Lectures (IIT)', type: 'Course', url: 'https://nptel.ac.in/' },
          { name: 'GATE CSE Syllabus & Guides', type: 'Documentation', url: 'https://gate2026.iitd.ac.in/' }
        ]
      },
      {
        phase: 2,
        title: 'Research Literacy & LaTeX',
        duration: '2 Months',
        description: 'Learn to read professional scientific literature and typeset reports in LaTeX.',
        topics: ['Using Google Scholar and research search engines', 'Deconstructing abstract, methodology, results of papers', 'Typesetting documents, math formulas, citations in Overleaf (LaTeX)', 'Re-implementing a paper algorithm in Python/Matlab'],
        resources: [
          { name: 'Overleaf Learn (LaTeX Guides)', type: 'Documentation', url: 'https://www.overleaf.com/learn' },
          { name: 'IEEE / ACM Library Access', type: 'Documentation', url: 'https://ieeexplore.ieee.org/' }
        ]
      },
      {
        phase: 3,
        title: 'Standard Test Prep & Portfolio',
        duration: '3 Months',
        description: 'Prepare exams and applications for Masters/PhD programs worldwide.',
        topics: ['GATE mock exams and timing strategies', 'GRE vocabulary, quantitative analysis, writing sections', 'TOEFL/IELTS vocabulary and speaking modules', 'Drafting a Statement of Purpose (SOP) and requesting recommendation letters (LORs)'],
        resources: [
          { name: 'ETS GRE Official Materials', type: 'Documentation', url: 'https://www.ets.org/gre' },
          { name: 'Magoosh Prep', type: 'Course', url: 'https://magoosh.com/' }
        ]
      },
      {
        phase: 4,
        title: 'Research Project & Apply',
        duration: '3 Months',
        description: 'Complete a scientific project under a professor and submit applications.',
        topics: ['B.Tech final year thesis or research internship with a professor', 'Writing paper draft, choosing target conference/journal', 'Applying to universities via admissions portals', 'Preparing research slides for interviews'],
        resources: [
          { name: 'ResearchGate (Networking with authors)', type: 'Practice', url: 'https://www.researchgate.net/' }
        ]
      }
    ],
    projects: [
      {
        name: 'B.Tech Literature Review & Simulation Paper',
        description: 'A formal survey paper on a modern topic (e.g., Federated Learning security) with a Python simulation comparing three standard models in LaTeX.',
        difficulty: 'Advanced',
        keywords: ['LaTeX', 'Python', 'Google Scholar', 'Research Survey', 'Overleaf']
      },
      {
        name: 'GATE MCQ Solver App',
        description: 'Web portal with past GATE questions divided by topics, including score history, timers, and detailed explanation text panels.',
        difficulty: 'Intermediate',
        keywords: ['React', 'Node.js', 'PostgreSQL', 'GATE', 'MathJax']
      },
      {
        name: 'Algorithm Implementation Comparison',
        description: 'Coding and profiling two different shortest path algorithms on massive graphs, comparing RAM usage and execution times.',
        difficulty: 'Beginner',
        keywords: ['Python', 'Matplotlib', 'Algorithms', 'Complexity Analysis']
      }
    ],
    interviewQuestions: [
      {
        question: 'Explain the difference between P, NP, and NP-Complete problems. Give an example of each.',
        category: 'Technical',
        idealKeywords: ['P class', 'NP class', 'Polynomial time', 'Verification', 'NP-Complete', 'NP-Hard', 'Reduction', 'SAT'],
        hints: [
          'P problems are solvable in polynomial time (e.g., Sorting).',
          'NP problems are verifiable in polynomial time (e.g., Sudoku, SAT).',
          'NP-Complete problems are the hardest in NP; any NP problem can be reduced to them in polynomial time. (e.g., TSP, SAT).'
        ]
      },
      {
        question: 'How do you critically evaluate a research paper? What sections do you check to verify the results are sound?',
        category: 'Technical',
        idealKeywords: ['Methodology', 'Baselines', 'Ablation study', 'Statistical significance', 'Limitations', 'Reproducibility'],
        hints: [
          'Check if they compare against modern, appropriate baselines.',
          'Look for ablation studies showing the impact of individual features.',
          'Audit sample sizes, confidence margins, and if code is open-source for replication.'
        ]
      },
      {
        question: 'Why do you want to pursue research/higher studies rather than joining an industry development role immediately?',
        category: 'Behavioral',
        idealKeywords: ['Intellectual curiosity', 'Deep specialization', 'Autonomy', 'Original contribution', 'Long-term goals'],
        hints: [
          'Highlight a desire for deep problem solving over writing repeatable product code.',
          'Mention your long-term goals (R&D labs, teaching, PhD specialization).',
          'Share a brief story of a college project where you wanted to read papers to improve it further.'
        ]
      }
    ]
  }
];
