export interface Software {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  rating: number;
  reviewCount: number;
  pricing: {
    free: boolean;
    startingPrice: number;
    priceUnit: string;
  };
  bestFor: string[];
  features: {
    category: string;
    items: { name: string; available: boolean }[];
  }[];
  pros: string[];
  cons: string[];
  dnaScores: {
    easeOfUse: number;
    featureDepth: number;
    valueForMoney: number;
    supportQuality: number;
    scalability: number;
  };
  companySize: string[];
  integrations: string[];
  description: string;
}

export const softwareDatabase: Software[] = [
  {
    id: "zoho-people",
    name: "Zoho People",
    tagline: "All-in-one HR platform for growing businesses",
    logo: "https://www.zoho.com/people/images/zoho-people-logo.png",
    rating: 4.4,
    reviewCount: 523,
    pricing: {
      free: true,
      startingPrice: 1.5,
      priceUnit: "user/month"
    },
    bestFor: ["Small to Medium Businesses", "Budget-Conscious Teams", "Remote Teams"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: true },
          { name: "Goal Setting", available: true },
          { name: "Learning Management", available: true },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Affordable pricing with free plan",
      "Comprehensive feature set",
      "Easy to use interface",
      "Great mobile app",
      "Strong integration ecosystem"
    ],
    cons: [
      "Limited customization on lower tiers",
      "Reporting could be more intuitive",
      "Customer support response times vary"
    ],
    dnaScores: {
      easeOfUse: 85,
      featureDepth: 80,
      valueForMoney: 95,
      supportQuality: 75,
      scalability: 85
    },
    companySize: ["1-10", "11-50", "51-200"],
    integrations: ["Slack", "Google Workspace", "Microsoft 365", "Zapier"],
    description: "Zoho People is a comprehensive HR management platform that helps businesses automate HR processes, from attendance to performance management."
  },
  {
    id: "bamboohr",
    name: "BambooHR",
    tagline: "The #1 HR software for small and medium businesses",
    logo: "https://www.bamboohr.com/assets/images/bamboohr-logo.svg",
    rating: 4.6,
    reviewCount: 1247,
    pricing: {
      free: false,
      startingPrice: 6,
      priceUnit: "user/month"
    },
    bestFor: ["Growing Companies", "Employee Experience Focus", "Data-Driven HR Teams"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: true },
          { name: "Goal Setting", available: true },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: true }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Intuitive, user-friendly interface",
      "Excellent onboarding experience",
      "Strong reporting and analytics",
      "Great customer support",
      "Modern, clean design"
    ],
    cons: [
      "Higher pricing than competitors",
      "Limited customization options",
      "No payroll in base package"
    ],
    dnaScores: {
      easeOfUse: 95,
      featureDepth: 85,
      valueForMoney: 75,
      supportQuality: 90,
      scalability: 80
    },
    companySize: ["11-50", "51-200", "200+"],
    integrations: ["Slack", "Google Workspace", "Microsoft 365", "ADP", "Gusto"],
    description: "BambooHR is an award-winning HR software that helps you manage employee data, hiring, onboarding, compensation, and culture in one place."
  },
  {
    id: "connecteam",
    name: "Connecteam",
    tagline: "The all-in-one app for deskless teams",
    logo: "https://connecteam.com/wp-content/themes/connecteam/assets/images/logo.svg",
    rating: 4.8,
    reviewCount: 892,
    pricing: {
      free: true,
      startingPrice: 0.5,
      priceUnit: "user/month"
    },
    bestFor: ["Deskless Workers", "Field Teams", "Frontline Employees"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: true },
          { name: "Goal Setting", available: false },
          { name: "Learning Management", available: true },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: false }
        ]
      }
    ],
    pros: [
      "Extremely affordable pricing",
      "Excellent mobile-first design",
      "Great for field teams",
      "Easy employee communication",
      "GPS time tracking"
    ],
    cons: [
      "Limited desktop experience",
      "Fewer integrations than competitors",
      "Basic reporting capabilities"
    ],
    dnaScores: {
      easeOfUse: 90,
      featureDepth: 70,
      valueForMoney: 98,
      supportQuality: 85,
      scalability: 75
    },
    companySize: ["1-10", "11-50", "51-200"],
    integrations: ["Slack", "Google Calendar", "QuickBooks"],
    description: "Connecteam is a mobile-first employee management app designed specifically for deskless and frontline workers."
  },
  {
    id: "deel",
    name: "Deel",
    tagline: "Global payroll and compliance for remote teams",
    logo: "https://www.deel.com/hubfs/Deel-2023/Logo/Deel-Logo-Blue.svg",
    rating: 4.7,
    reviewCount: 1534,
    pricing: {
      free: false,
      startingPrice: 49,
      priceUnit: "contractor/month"
    },
    bestFor: ["International Teams", "Contractor Management", "Global Payroll"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: false },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: false },
          { name: "Goal Setting", available: false },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Best-in-class global compliance",
      "Supports 150+ countries",
      "Streamlined contractor payments",
      "Excellent legal support",
      "Automated tax compliance"
    ],
    cons: [
      "Higher pricing for premium features",
      "Focused on payroll/compliance only",
      "Learning curve for complex setups"
    ],
    dnaScores: {
      easeOfUse: 80,
      featureDepth: 70,
      valueForMoney: 75,
      supportQuality: 88,
      scalability: 95
    },
    companySize: ["11-50", "51-200", "200+"],
    integrations: ["Slack", "QuickBooks", "Xero", "Greenhouse", "Lever"],
    description: "Deel simplifies global payroll and compliance, enabling companies to hire anyone, anywhere with full legal compliance."
  },
  {
    id: "workable",
    name: "Workable",
    tagline: "The world's leading hiring platform",
    logo: "https://www.workable.com/images/workable-logo-blue.svg",
    rating: 4.5,
    reviewCount: 678,
    pricing: {
      free: false,
      startingPrice: 149,
      priceUnit: "month"
    },
    bestFor: ["Recruiting Teams", "High-Volume Hiring", "Talent Acquisition"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: false },
          { name: "Leave Management", available: false },
          { name: "Time Tracking", available: false }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: false },
          { name: "Goal Setting", available: false },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Powerful applicant tracking",
      "AI-powered candidate sourcing",
      "Excellent job posting distribution",
      "Strong interview scheduling",
      "Great candidate experience"
    ],
    cons: [
      "Focused primarily on recruiting",
      "Limited HR management features",
      "Can be expensive for small teams"
    ],
    dnaScores: {
      easeOfUse: 85,
      featureDepth: 90,
      valueForMoney: 70,
      supportQuality: 85,
      scalability: 90
    },
    companySize: ["11-50", "51-200", "200+"],
    integrations: ["LinkedIn", "Indeed", "Slack", "Google Calendar", "Microsoft Teams"],
    description: "Workable is a comprehensive recruiting software that helps companies find, evaluate, and hire the best candidates faster."
  },
  {
    id: "freshteam",
    name: "Freshteam",
    tagline: "Smart HR software for growing businesses",
    logo: "https://www.freshworks.com/static-assets/images/logos/freshteam-logo.svg",
    rating: 4.3,
    reviewCount: 445,
    pricing: {
      free: true,
      startingPrice: 1.2,
      priceUnit: "user/month"
    },
    bestFor: ["Small Businesses", "Startups", "Cost-Effective HR"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: true },
          { name: "Goal Setting", available: false },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Very affordable pricing",
      "Good recruiting features",
      "Part of Freshworks ecosystem",
      "Clean, modern interface",
      "Solid onboarding tools"
    ],
    cons: [
      "Limited advanced HR features",
      "Reporting needs improvement",
      "Fewer integrations than competitors"
    ],
    dnaScores: {
      easeOfUse: 88,
      featureDepth: 75,
      valueForMoney: 90,
      supportQuality: 80,
      scalability: 75
    },
    companySize: ["1-10", "11-50", "51-200"],
    integrations: ["Slack", "Google Workspace", "Microsoft 365", "Freshdesk"],
    description: "Freshteam by Freshworks helps you attract, hire, and onboard new hires, manage employee information, and handle time off - all in one place."
  },
  {
    id: "orangehrm",
    name: "OrangeHRM",
    tagline: "Open source HR management for everyone",
    logo: "https://www.orangehrm.com/assets/img/OrangeHRM-Logo.svg",
    rating: 4.2,
    reviewCount: 356,
    pricing: {
      free: true,
      startingPrice: 0,
      priceUnit: "self-hosted"
    },
    bestFor: ["Budget-Conscious", "Self-Hosted Solutions", "Customization Needs"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: true },
          { name: "Goal Setting", available: true },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Completely free open-source option",
      "Highly customizable",
      "Self-hosted for data control",
      "Active community support",
      "No vendor lock-in"
    ],
    cons: [
      "Requires technical expertise",
      "UI feels dated",
      "Self-hosting maintenance required"
    ],
    dnaScores: {
      easeOfUse: 65,
      featureDepth: 80,
      valueForMoney: 100,
      supportQuality: 70,
      scalability: 75
    },
    companySize: ["1-10", "11-50", "51-200"],
    integrations: ["LDAP", "Custom APIs", "Third-party plugins"],
    description: "OrangeHRM is a free, open-source HR management software that can be self-hosted or used as a cloud service."
  },
  {
    id: "bitrix24",
    name: "Bitrix24",
    tagline: "All-in-one business workspace",
    logo: "https://www.bitrix24.com/images/bitrix24_logo.svg",
    rating: 4.1,
    reviewCount: 789,
    pricing: {
      free: true,
      startingPrice: 49,
      priceUnit: "organization/month"
    },
    bestFor: ["Small Teams", "Unified Workspace", "CRM + HR Combo"],
    features: [
      {
        category: "Core HR",
        items: [
          { name: "Employee Database", available: true },
          { name: "Attendance Tracking", available: true },
          { name: "Leave Management", available: true },
          { name: "Time Tracking", available: true }
        ]
      },
      {
        category: "Talent Management",
        items: [
          { name: "Performance Reviews", available: false },
          { name: "Goal Setting", available: true },
          { name: "Learning Management", available: false },
          { name: "Succession Planning", available: false }
        ]
      },
      {
        category: "Advanced Features",
        items: [
          { name: "Mobile App", available: true },
          { name: "Custom Workflows", available: true },
          { name: "Analytics Dashboard", available: true },
          { name: "API Access", available: true }
        ]
      }
    ],
    pros: [
      "Free for unlimited users",
      "Includes CRM and project management",
      "Great communication tools",
      "Comprehensive feature set",
      "Good value for money"
    ],
    cons: [
      "Overwhelming interface",
      "Steep learning curve",
      "HR features are basic"
    ],
    dnaScores: {
      easeOfUse: 60,
      featureDepth: 85,
      valueForMoney: 95,
      supportQuality: 75,
      scalability: 80
    },
    companySize: ["1-10", "11-50", "51-200"],
    integrations: ["Microsoft 365", "Google Workspace", "Mailchimp", "Zapier"],
    description: "Bitrix24 is a comprehensive business platform that combines CRM, project management, and HR tools in one unified workspace."
  }
];
