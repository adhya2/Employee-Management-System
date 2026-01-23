const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Daily Report",
        description: "Compile and submit the daily productivity report.",
        date: "2025-11-20",
        category: "Reporting",
        active: true,
        newtask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix UI Bug",
        description: "Resolve button alignment issue in dashboard.",
        date: "2025-11-21",
        category: "Development",  
        active: true,
        newtask: false,
        completed: false,
        failed: false
      },
      {
        title: "Team Meeting",
        description: "Attend daily standup meeting.",
        date: "2025-11-21",
        category: "Meetings",
        active: false,
        newtask: false,
        completed: true,
        failed: false
      }
    ]
  },

  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Backup",
        description: "Perform weekly backup of company databases.",
        date: "2025-11-18",
        category: "Maintenance",
        active: false,
        newtask: false,
        completed: true,
        failed: false
      },
      {
        title: "Client Email Reply",
        description: "Respond to pending client queries.",
        date: "2025-11-22",
        category: "Communication",
        active: true,
        newtask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review PR#108 and approve changes.",
        date: "2025-11-20",
        category: "Development",
        active: false,
        newtask: false,
        completed: false,
        failed: true
      },
      {
        title: "Testing API",
        description: "Test authentication API and log results.",
        date: "2025-11-21",
        category: "Testing",
        active: true,
        newtask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Write Documentation",
        description: "Prepare documentation for new API endpoints.",
        date: "2025-11-19",
        category: "Documentation",
        active: true,
        newtask: false,
        completed: false,
        failed: false
      },
      {
        title: "Bug Fix Sprint",
        description: "Fix assigned bugs for sprint 14.",
        date: "2025-11-20",
        category: "Development",
        active: true,
        newtask: true,
        completed: false,
        failed: false
      },
      {
        title: "Design Review",
        description: "Review new dashboard wireframes.",
        date: "2025-11-22",
        category: "Design",
        active: false,
        newtask: false,
        completed: true,
        failed: false
      }
    ]
  },

  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Performance Testing",
        description: "Run load tests on new deployment.",
        date: "2025-11-18",
        category: "Testing",
        active: true,
        newtask: true,
        completed: false,
        failed: false
      },
      {
        title: "Refactor Codebase",
        description: "Improve structure of the analytics module.",
        date: "2025-11-23",
        category: "Development",
        active: false,
        newtask: false,
        completed: false,
        failed: true
      },
      {
        title: "Security Audit",
        description: "Check for vulnerabilities in API routes.",
        date: "2025-11-21",
        category: "Security",
        active: true,
        newtask: false,
        completed: false,
        failed: false
      },
      {
        title: "Write Test Cases",
        description: "Create and update unit tests.",
        date: "2025-11-20",
        category: "Testing",
        active: false,
        newtask: false,
        completed: true,
        failed: false
      },
      {
        title: "Team Sync",
        description: "Weekly sync-up with project team.",
        date: "2025-11-24",
        category: "Meetings",
        active: false,
        newtask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Research New Tools",
        description: "Explore new productivity tools for workflow improvement.",
        date: "2025-11-20",
        category: "Research",
        active: true,
        newtask: true,
        completed: false,
        failed: false
      },
      {
        title: "Content Update",
        description: "Update content on landing page.",
        date: "2025-11-21",
        category: "Content",
        active: true,
        newtask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Mobile Responsive Issues",
        description: "Resolve UI issues on mobile layout.",
        date: "2025-11-22",
        category: "Development",
        active: false,
        newtask: false,
        completed: true,
        failed: false
      },
      {
        title: "SEO Optimization",
        description: "Improve page SEO scores.",
        date: "2025-11-23",
        category: "SEO",
        active: false,
        newtask: false,
        completed: false,
        failed: true
      },
      {
        title: "Client Demo",
        description: "Showcase new feature to the client.",
        date: "2025-11-24",
        category: "Meetings",
        active: true,
        newtask: false,
        completed: false,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage = () =>{
  localStorage.setItem('employees', employees);
}

export const getLocalStorage = () => {

}