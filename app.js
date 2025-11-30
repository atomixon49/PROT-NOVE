// Demo Data
const DEMO_CREDENTIALS = {
    business: {
        email: 'business@techcorp.com',
        password: 'business123'
    },
    employee: {
        email: 'employee@mail.com',
        password: 'employee123'
    }
};

const EMPLOYEES_DATA = [
    // Technology
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Full Stack Developer',
        level: 'Senior',
        experience: 8,
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
        matchScore: 95,
        projects: 47,
        applied: true,
        location: 'San Francisco, CA',
        email: 'sarah.j@email.com',
        bio: 'Passionate full-stack developer with 8 years of experience building scalable web applications. Love solving complex problems and mentoring junior developers.'
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Frontend Developer',
        level: 'Mid-Level',
        experience: 5,
        skills: ['React', 'TypeScript', 'CSS', 'Vue.js'],
        matchScore: 88,
        projects: 32,
        applied: true,
        location: 'Seattle, WA',
        email: 'mchen@email.com',
        bio: 'Frontend specialist focused on creating beautiful, performant user interfaces. Expert in modern JavaScript frameworks and responsive design.'
    },
    {
        id: 3,
        name: 'Emily Rodriguez',
        role: 'UI/UX Designer',
        level: 'Senior',
        experience: 7,
        skills: ['Figma', 'Adobe XD', 'Design Systems', 'User Research'],
        matchScore: 92,
        projects: 56,
        applied: false,
        location: 'Austin, TX',
        email: 'emily.r@email.com',
        bio: 'Award-winning designer specializing in user-centered design. Created design systems for Fortune 500 companies and startups alike.'
    },
    {
        id: 4,
        name: 'David Kim',
        role: 'Backend Developer',
        level: 'Senior',
        experience: 9,
        skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
        matchScore: 90,
        projects: 61,
        applied: true,
        location: 'New York, NY',
        email: 'dkim@email.com',
        bio: 'Backend architect with expertise in building high-performance, scalable systems. Passionate about clean code and system design.'
    },
    {
        id: 5,
        name: 'Jessica Taylor',
        role: 'Data Scientist',
        level: 'Mid-Level',
        experience: 4,
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
        matchScore: 78,
        projects: 28,
        applied: false,
        location: 'Boston, MA',
        email: 'jtaylor@email.com',
        bio: 'Data scientist with a focus on predictive modeling and machine learning. Experienced in turning data into actionable business insights.'
    },
    // Sales & Business Development
    {
        id: 6,
        name: 'Robert Anderson',
        role: 'Sales Manager',
        level: 'Senior',
        experience: 10,
        skills: ['B2B Sales', 'Team Leadership', 'CRM', 'Negotiation', 'Strategy'],
        matchScore: 87,
        projects: 45,
        applied: true,
        location: 'Chicago, IL',
        email: 'randerson@email.com',
        bio: 'Results-driven sales leader with 10+ years closing enterprise deals. Proven track record of exceeding quotas and building high-performing teams.'
    },
    {
        id: 7,
        name: 'Amanda White',
        role: 'Sales Associate',
        level: 'Mid-Level',
        experience: 4,
        skills: ['Customer Relations', 'Sales', 'Communication', 'CRM', 'Prospecting'],
        matchScore: 81,
        projects: 38,
        applied: false,
        location: 'Miami, FL',
        email: 'awhite@email.com',
        bio: 'Enthusiastic sales professional specializing in customer relationship building. Consistently exceed sales targets through personalized approach.'
    },
    {
        id: 8,
        name: 'Carlos Mendez',
        role: 'Business Development Manager',
        level: 'Senior',
        experience: 8,
        skills: ['Partnership Development', 'Strategy', 'Negotiation', 'Market Analysis'],
        matchScore: 89,
        projects: 52,
        applied: true,
        location: 'Los Angeles, CA',
        email: 'cmendez@email.com',
        bio: 'Strategic business developer with expertise in forging partnerships and expanding market presence. Skilled in identifying growth opportunities.'
    },
    // Marketing & Communications
    {
        id: 9,
        name: 'Lisa Thompson',
        role: 'Marketing Manager',
        level: 'Senior',
        experience: 7,
        skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics', 'Social Media'],
        matchScore: 93,
        projects: 64,
        applied: true,
        location: 'Denver, CO',
        email: 'lthompson@email.com',
        bio: 'Creative marketing strategist with proven success in digital campaigns. Expert in data-driven marketing and brand development.'
    },
    {
        id: 10,
        name: 'Kevin Park',
        role: 'Content Writer',
        level: 'Mid-Level',
        experience: 5,
        skills: ['Copywriting', 'SEO', 'Content Strategy', 'Blogging', 'Editing'],
        matchScore: 76,
        projects: 41,
        applied: false,
        location: 'Portland, OR',
        email: 'kpark@email.com',
        bio: 'Versatile content creator specializing in engaging, SEO-optimized content. Published work across tech, lifestyle, and business sectors.'
    },
    {
        id: 11,
        name: 'Nina Patel',
        role: 'Social Media Manager',
        level: 'Mid-Level',
        experience: 4,
        skills: ['Social Media', 'Content Creation', 'Community Management', 'Analytics'],
        matchScore: 84,
        projects: 35,
        applied: true,
        location: 'Atlanta, GA',
        email: 'npatel@email.com',
        bio: 'Social media expert with a knack for viral content and community engagement. Grew multiple brands from zero to 100k+ followers.'
    },
    // Administration & Operations
    {
        id: 12,
        name: 'Jennifer Lee',
        role: 'Office Administrator',
        level: 'Senior',
        experience: 9,
        skills: ['Office Management', 'Scheduling', 'Communication', 'MS Office', 'Organization'],
        matchScore: 79,
        projects: 48,
        applied: false,
        location: 'Dallas, TX',
        email: 'jlee@email.com',
        bio: 'Highly organized administrator with expertise in streamlining office operations. Known for exceptional multitasking and problem-solving skills.'
    },
    {
        id: 13,
        name: 'Thomas Wright',
        role: 'Operations Manager',
        level: 'Senior',
        experience: 11,
        skills: ['Operations', 'Process Improvement', 'Team Leadership', 'Logistics', 'Budget'],
        matchScore: 91,
        projects: 67,
        applied: true,
        location: 'Houston, TX',
        email: 'twright@email.com',
        bio: 'Operations leader focused on efficiency and continuous improvement. Successfully reduced costs by 30% while improving service quality.'
    },
    {
        id: 14,
        name: 'Patricia Moore',
        role: 'Executive Assistant',
        level: 'Mid-Level',
        experience: 6,
        skills: ['Executive Support', 'Scheduling', 'Communication', 'Project Coordination'],
        matchScore: 83,
        projects: 29,
        applied: false,
        location: 'Washington, DC',
        email: 'pmoore@email.com',
        bio: 'Proactive executive assistant with experience supporting C-level executives. Expert in managing complex schedules and high-priority projects.'
    },
    // Human Resources
    {
        id: 15,
        name: 'Maria Garcia',
        role: 'HR Manager',
        level: 'Senior',
        experience: 8,
        skills: ['Recruitment', 'Employee Relations', 'HR Policy', 'Training', 'Compliance'],
        matchScore: 88,
        projects: 53,
        applied: true,
        location: 'Phoenix, AZ',
        email: 'mgarcia@email.com',
        bio: 'Strategic HR professional specializing in talent acquisition and employee development. Built HR departments from ground up for multiple startups.'
    },
    {
        id: 16,
        name: 'Daniel Brown',
        role: 'Recruiter',
        level: 'Mid-Level',
        experience: 5,
        skills: ['Talent Acquisition', 'Interviewing', 'LinkedIn', 'ATS', 'Networking'],
        matchScore: 77,
        projects: 42,
        applied: false,
        location: 'San Diego, CA',
        email: 'dbrown@email.com',
        bio: 'Tech recruiter with a passion for connecting top talent with great opportunities. Placed 200+ candidates in the last 3 years.'
    },
    // Finance & Accounting
    {
        id: 17,
        name: 'Christopher Davis',
        role: 'Financial Analyst',
        level: 'Senior',
        experience: 7,
        skills: ['Financial Modeling', 'Excel', 'Forecasting', 'Analysis', 'Reporting'],
        matchScore: 86,
        projects: 44,
        applied: true,
        location: 'Charlotte, NC',
        email: 'cdavis@email.com',
        bio: 'Detail-oriented financial analyst with expertise in financial modeling and forecasting. Helped companies make data-driven investment decisions.'
    },
    {
        id: 18,
        name: 'Michelle Wilson',
        role: 'Accountant',
        level: 'Mid-Level',
        experience: 6,
        skills: ['Accounting', 'QuickBooks', 'Tax Preparation', 'Auditing', 'Financial Reporting'],
        matchScore: 80,
        projects: 36,
        applied: false,
        location: 'Philadelphia, PA',
        email: 'mwilson@email.com',
        bio: 'CPA with comprehensive accounting experience. Specialized in small business accounting and tax optimization strategies.'
    },
    // Customer Service & Support
    {
        id: 19,
        name: 'Brandon Scott',
        role: 'Customer Success Manager',
        level: 'Senior',
        experience: 6,
        skills: ['Customer Relations', 'Account Management', 'Problem Solving', 'CRM', 'Training'],
        matchScore: 85,
        projects: 58,
        applied: true,
        location: 'Nashville, TN',
        email: 'bscott@email.com',
        bio: 'Customer-focused professional dedicated to ensuring client success and satisfaction. Maintained 98% customer retention rate.'
    },
    {
        id: 20,
        name: 'Sophia Martinez',
        role: 'Customer Support Specialist',
        level: 'Junior',
        experience: 2,
        skills: ['Customer Service', 'Communication', 'Zendesk', 'Problem Solving', 'Empathy'],
        matchScore: 74,
        projects: 22,
        applied: false,
        location: 'Orlando, FL',
        email: 'smartinez@email.com',
        bio: 'Friendly and patient support specialist committed to resolving customer issues quickly. Consistently receive 5-star customer ratings.'
    },
    // Design & Creative
    {
        id: 21,
        name: 'Oliver Zhang',
        role: 'Graphic Designer',
        level: 'Mid-Level',
        experience: 5,
        skills: ['Adobe Creative Suite', 'Branding', 'Illustration', 'Typography', 'Print Design'],
        matchScore: 82,
        projects: 71,
        applied: true,
        location: 'Brooklyn, NY',
        email: 'ozhang@email.com',
        bio: 'Creative designer with a strong portfolio in branding and visual identity. Worked with clients ranging from startups to Fortune 500 companies.'
    },
    {
        id: 22,
        name: 'Isabella Cooper',
        role: 'Video Editor',
        level: 'Mid-Level',
        experience: 4,
        skills: ['Premiere Pro', 'After Effects', 'Color Grading', 'Motion Graphics', 'Storytelling'],
        matchScore: 79,
        projects: 49,
        applied: false,
        location: 'Los Angeles, CA',
        email: 'icooper@email.com',
        bio: 'Talented video editor specializing in commercial and social media content. Created viral videos with millions of views.'
    },
    // Project Management
    {
        id: 23,
        name: 'Andrew Foster',
        role: 'Project Manager',
        level: 'Senior',
        experience: 9,
        skills: ['Agile', 'Scrum', 'JIRA', 'Team Leadership', 'Risk Management'],
        matchScore: 94,
        projects: 68,
        applied: true,
        location: 'San Jose, CA',
        email: 'afoster@email.com',
        bio: 'Certified PMP with extensive experience leading cross-functional teams. Delivered 50+ projects on time and under budget.'
    },
    {
        id: 24,
        name: 'Samantha Hill',
        role: 'Product Manager',
        level: 'Senior',
        experience: 7,
        skills: ['Product Strategy', 'Roadmapping', 'User Stories', 'Analytics', 'Stakeholder Management'],
        matchScore: 91,
        projects: 43,
        applied: true,
        location: 'San Francisco, CA',
        email: 'shill@email.com',
        bio: 'Strategic product manager with a track record of launching successful products. Expert in balancing user needs with business goals.'
    },
    // Additional Tech Roles
    {
        id: 25,
        name: 'Ryan Cooper',
        role: 'DevOps Engineer',
        level: 'Senior',
        experience: 6,
        skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
        matchScore: 85,
        projects: 39,
        applied: false,
        location: 'Seattle, WA',
        email: 'rcooper@email.com',
        bio: 'DevOps specialist focused on automation and infrastructure as code. Reduced deployment time by 70% through CI/CD optimization.'
    },
    {
        id: 26,
        name: 'Emma Watson',
        role: 'QA Engineer',
        level: 'Mid-Level',
        experience: 5,
        skills: ['Test Automation', 'Selenium', 'JIRA', 'API Testing', 'Quality Assurance'],
        matchScore: 81,
        projects: 37,
        applied: true,
        location: 'Austin, TX',
        email: 'ewatson@email.com',
        bio: 'Quality-focused engineer passionate about delivering bug-free software. Implemented automated testing frameworks that caught 95% of bugs.'
    },
    {
        id: 27,
        name: 'Lucas Silva',
        role: 'Mobile Developer',
        level: 'Junior',
        experience: 2,
        skills: ['React Native', 'JavaScript', 'iOS', 'Android'],
        matchScore: 72,
        projects: 15,
        applied: false,
        location: 'Miami, FL',
        email: 'lsilva@email.com',
        bio: 'Enthusiastic mobile developer eager to create innovative apps. Published 3 apps with 50k+ combined downloads.'
    }
];

const COMPANIES_DATA = [
    // Technology Companies
    {
        id: 1,
        name: 'TechCorp Solutions',
        industry: 'Technology',
        location: 'San Francisco, CA',
        about: 'TechCorp Solutions is a leading cloud infrastructure company revolutionizing how businesses scale their operations. We specialize in enterprise-grade solutions that power Fortune 500 companies worldwide.',
        mission: 'To empower businesses with cutting-edge technology that drives innovation and growth.',
        culture: 'Fast-paced, collaborative environment where innovation meets execution. We value work-life balance and continuous learning.',
        jobOpenings: [
            {
                id: 101,
                title: 'Senior Full Stack Developer',
                description: 'Join our innovative team building next-generation cloud solutions. We\'re looking for passionate developers who love solving complex problems.',
                requirements: ['JavaScript', 'React', 'Node.js', 'AWS', '5+ years exp'],
                salary: '$120k - $180k',
                applicants: 47,
                status: 'open',
                matchScore: 95
            },
            {
                id: 102,
                title: 'DevOps Engineer',
                description: 'Build and maintain our cloud infrastructure. Automate deployment pipelines and ensure 99.99% uptime.',
                requirements: ['AWS', 'Docker', 'Kubernetes', 'Terraform', '4+ years exp'],
                salary: '$115k - $165k',
                applicants: 32,
                status: 'open',
                matchScore: 88
            },
            {
                id: 103,
                title: 'Product Manager',
                description: 'Define product strategy and roadmap for our flagship SaaS platform.',
                requirements: ['Product Strategy', 'Agile', 'Analytics', '5+ years exp'],
                salary: '$130k - $180k',
                applicants: 28,
                status: 'open',
                matchScore: 82
            }
        ],
        size: '500-1000 employees',
        founded: 2015,
        website: 'www.techcorp.com',
        benefits: ['Health Insurance', 'Remote Work', '401k Match', 'Stock Options', 'Unlimited PTO'],
        // Legacy fields for backward compatibility
        jobTitle: 'Senior Full Stack Developer',
        description: 'Join our innovative team building next-generation cloud solutions. We\'re looking for passionate developers who love solving complex problems.',
        requirements: ['JavaScript', 'React', 'Node.js', 'AWS', '5+ years exp'],
        salary: '$120k - $180k',
        matchScore: 95
    },
    {
        id: 2,
        name: 'CloudScale Systems',
        industry: 'Technology',
        location: 'Austin, TX',
        jobTitle: 'DevOps Engineer',
        description: 'Build and maintain cloud infrastructure at scale. Automate everything and ensure 99.99% uptime.',
        requirements: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', '4+ years exp'],
        salary: '$125k - $175k',
        matchScore: 85,
        size: '200-500 employees',
        founded: 2018,
        website: 'www.cloudscale.io',
        benefits: ['Health Insurance', 'Remote Work', 'Learning Budget', 'Gym Membership']
    },
    {
        id: 3,
        name: 'DataVision Analytics',
        industry: 'Technology',
        location: 'Seattle, WA',
        jobTitle: 'Data Scientist',
        description: 'Work on cutting-edge ML models and data pipelines. Transform raw data into actionable business insights.',
        requirements: ['Python', 'Machine Learning', 'SQL', 'Statistics', '3+ years exp'],
        salary: '$115k - $170k',
        matchScore: 78,
        size: '100-200 employees',
        founded: 2019,
        website: 'www.datavision.ai',
        benefits: ['Health Insurance', 'Flexible Hours', 'Conference Budget', 'Stock Options']
    },
    {
        id: 4,
        name: 'MobileFirst Apps',
        industry: 'Technology',
        location: 'Miami, FL',
        jobTitle: 'Mobile Developer',
        description: 'Create amazing mobile experiences for iOS and Android. Work on apps used by millions daily.',
        requirements: ['React Native', 'iOS', 'Android', 'JavaScript', '2+ years exp'],
        salary: '$90k - $130k',
        matchScore: 72,
        size: '50-100 employees',
        founded: 2020,
        website: 'www.mobilefirst.app',
        benefits: ['Health Insurance', 'Remote Work', 'Team Events', 'Learning Budget']
    },
    // Finance Companies
    {
        id: 5,
        name: 'FinanceHub Inc',
        industry: 'Finance',
        location: 'New York, NY',
        jobTitle: 'Frontend Developer',
        description: 'Build cutting-edge financial platforms that serve millions of users. Work with modern tech stack in a fast-paced environment.',
        requirements: ['React', 'TypeScript', 'Redux', 'Testing', '3+ years exp'],
        salary: '$100k - $150k',
        matchScore: 88,
        size: '1000+ employees',
        founded: 2010,
        website: 'www.financehub.com',
        benefits: ['Health Insurance', 'Bonus', '401k Match', 'Commuter Benefits', 'Gym']
    },
    {
        id: 6,
        name: 'InvestSmart Group',
        industry: 'Finance',
        location: 'Charlotte, NC',
        jobTitle: 'Financial Analyst',
        description: 'Join our investment team analyzing market trends and opportunities. Make data-driven recommendations for our clients.',
        requirements: ['Financial Modeling', 'Excel', 'Analysis', 'CFA', '5+ years exp'],
        salary: '$95k - $140k',
        matchScore: 86,
        size: '500-1000 employees',
        founded: 2008,
        website: 'www.investsmart.com',
        benefits: ['Health Insurance', 'Bonus', 'Professional Development', '401k Match']
    },
    {
        id: 7,
        name: 'AccountPro Services',
        industry: 'Finance',
        location: 'Philadelphia, PA',
        jobTitle: 'Senior Accountant',
        description: 'Manage accounting operations for diverse client portfolio. CPA required with strong technical skills.',
        requirements: ['CPA', 'QuickBooks', 'Tax', 'Auditing', '5+ years exp'],
        salary: '$85k - $120k',
        matchScore: 80,
        size: '50-100 employees',
        founded: 2012,
        website: 'www.accountpro.com',
        benefits: ['Health Insurance', 'Flexible Hours', 'Professional Development', 'Bonus']
    },
    // Healthcare Companies
    {
        id: 8,
        name: 'HealthTech Innovations',
        industry: 'Healthcare',
        location: 'Boston, MA',
        jobTitle: 'Backend Engineer',
        description: 'Help us revolutionize healthcare technology. Build scalable systems that improve patient outcomes worldwide.',
        requirements: ['Python', 'Django', 'PostgreSQL', 'Docker', '4+ years exp'],
        salary: '$110k - $160k',
        matchScore: 82,
        size: '200-500 employees',
        founded: 2016,
        website: 'www.healthtech.io',
        benefits: ['Health Insurance', 'Remote Work', 'Stock Options', 'Wellness Program']
    },
    {
        id: 9,
        name: 'MedCare Solutions',
        industry: 'Healthcare',
        location: 'Phoenix, AZ',
        jobTitle: 'Customer Success Manager',
        description: 'Support healthcare providers using our platform. Ensure client satisfaction and drive product adoption.',
        requirements: ['Customer Relations', 'Healthcare', 'CRM', 'Training', '4+ years exp'],
        salary: '$75k - $110k',
        matchScore: 85,
        size: '100-200 employees',
        founded: 2017,
        website: 'www.medcare.health',
        benefits: ['Health Insurance', 'Remote Work', 'PTO', 'Professional Development']
    },
    // Retail & E-commerce
    {
        id: 10,
        name: 'ShopNow E-commerce',
        industry: 'Retail',
        location: 'Los Angeles, CA',
        jobTitle: 'Marketing Manager',
        description: 'Lead digital marketing initiatives for our growing e-commerce platform. Drive customer acquisition and retention.',
        requirements: ['Digital Marketing', 'SEO', 'Analytics', 'Social Media', '5+ years exp'],
        salary: '$90k - $130k',
        matchScore: 93,
        size: '200-500 employees',
        founded: 2014,
        website: 'www.shopnow.com',
        benefits: ['Health Insurance', 'Employee Discount', 'Remote Work', 'Bonus']
    },
    {
        id: 11,
        name: 'FashionForward Retail',
        industry: 'Retail',
        location: 'Miami, FL',
        jobTitle: 'Sales Manager',
        description: 'Manage retail operations and lead sales team. Drive revenue growth and exceptional customer experiences.',
        requirements: ['Retail Management', 'Sales', 'Team Leadership', 'CRM', '6+ years exp'],
        salary: '$70k - $100k',
        matchScore: 87,
        size: '500-1000 employees',
        founded: 2005,
        website: 'www.fashionforward.com',
        benefits: ['Health Insurance', 'Employee Discount', 'Commission', 'Career Growth']
    },
    // Design & Creative Agencies
    {
        id: 12,
        name: 'DesignFirst Studio',
        industry: 'Creative',
        location: 'Brooklyn, NY',
        jobTitle: 'Senior UI/UX Designer',
        description: 'Create beautiful, intuitive experiences for millions of users. Lead design initiatives and mentor junior designers.',
        requirements: ['Figma', 'Design Systems', 'User Research', '5+ years exp'],
        salary: '$105k - $155k',
        matchScore: 92,
        size: '50-100 employees',
        founded: 2013,
        website: 'www.designfirst.studio',
        benefits: ['Health Insurance', 'Creative Freedom', 'Remote Work', 'Learning Budget']
    },
    {
        id: 13,
        name: 'Creative Minds Agency',
        industry: 'Creative',
        location: 'Portland, OR',
        jobTitle: 'Graphic Designer',
        description: 'Work on diverse branding and design projects for exciting clients. Collaborative, creative environment.',
        requirements: ['Adobe Creative Suite', 'Branding', 'Illustration', '3+ years exp'],
        salary: '$65k - $95k',
        matchScore: 82,
        size: '20-50 employees',
        founded: 2015,
        website: 'www.creativeminds.co',
        benefits: ['Health Insurance', 'Flexible Hours', 'Creative Projects', 'Team Events']
    },
    {
        id: 14,
        name: 'VideoWorks Production',
        industry: 'Creative',
        location: 'Los Angeles, CA',
        jobTitle: 'Video Editor',
        description: 'Edit commercial and social content for major brands. Fast-paced, creative environment with latest tools.',
        requirements: ['Premiere Pro', 'After Effects', 'Motion Graphics', '3+ years exp'],
        salary: '$70k - $105k',
        matchScore: 79,
        size: '50-100 employees',
        founded: 2011,
        website: 'www.videoworks.tv',
        benefits: ['Health Insurance', 'Creative Freedom', 'Latest Equipment', 'Portfolio Building']
    },
    // Consulting & Professional Services
    {
        id: 15,
        name: 'BizConsult Partners',
        industry: 'Consulting',
        location: 'Chicago, IL',
        jobTitle: 'Business Development Manager',
        description: 'Drive new business acquisition and client relationships. Work with Fortune 500 companies on strategic initiatives.',
        requirements: ['Business Development', 'Strategy', 'Consulting', 'MBA', '6+ years exp'],
        salary: '$110k - $160k',
        matchScore: 89,
        size: '200-500 employees',
        founded: 2007,
        website: 'www.bizconsult.com',
        benefits: ['Health Insurance', 'Bonus', 'Travel Opportunities', 'Professional Development']
    },
    {
        id: 16,
        name: 'TalentPro Recruiting',
        industry: 'HR Services',
        location: 'San Diego, CA',
        jobTitle: 'Senior Recruiter',
        description: 'Place top tech talent with leading companies. Build relationships and grow your network.',
        requirements: ['Recruiting', 'Tech Industry', 'LinkedIn', 'Networking', '4+ years exp'],
        salary: '$75k - $120k',
        matchScore: 77,
        size: '50-100 employees',
        founded: 2016,
        website: 'www.talentpro.io',
        benefits: ['Health Insurance', 'Commission', 'Remote Work', 'Flexible Hours']
    },
    // Operations & Management
    {
        id: 17,
        name: 'LogisticsPro Inc',
        industry: 'Logistics',
        location: 'Houston, TX',
        jobTitle: 'Operations Manager',
        description: 'Oversee logistics operations and optimize supply chain efficiency. Lead cross-functional teams.',
        requirements: ['Operations', 'Logistics', 'Team Leadership', 'Process Improvement', '8+ years exp'],
        salary: '$95k - $135k',
        matchScore: 91,
        size: '500-1000 employees',
        founded: 2009,
        website: 'www.logisticspro.com',
        benefits: ['Health Insurance', 'Bonus', '401k Match', 'Career Growth']
    },
    {
        id: 18,
        name: 'OfficeHub Solutions',
        industry: 'Business Services',
        location: 'Dallas, TX',
        jobTitle: 'Office Administrator',
        description: 'Manage office operations for our growing company. Coordinate schedules, facilities, and team events.',
        requirements: ['Office Management', 'Communication', 'MS Office', 'Organization', '5+ years exp'],
        salary: '$55k - $75k',
        matchScore: 79,
        size: '100-200 employees',
        founded: 2014,
        website: 'www.officehub.com',
        benefits: ['Health Insurance', 'PTO', 'Team Events', 'Professional Development']
    },
    // Project Management & Product
    {
        id: 19,
        name: 'AgileWorks Tech',
        industry: 'Technology',
        location: 'San Jose, CA',
        jobTitle: 'Senior Project Manager',
        description: 'Lead complex software projects using Agile methodologies. Work with distributed teams on cutting-edge products.',
        requirements: ['PMP', 'Agile', 'Scrum', 'JIRA', 'Team Leadership', '7+ years exp'],
        salary: '$115k - $165k',
        matchScore: 94,
        size: '200-500 employees',
        founded: 2015,
        website: 'www.agileworks.tech',
        benefits: ['Health Insurance', 'Remote Work', 'Stock Options', 'Learning Budget', 'Bonus']
    },
    {
        id: 20,
        name: 'ProductVision Labs',
        industry: 'Technology',
        location: 'San Francisco, CA',
        jobTitle: 'Product Manager',
        description: 'Define product strategy and roadmap for our SaaS platform. Work closely with engineering and design teams.',
        requirements: ['Product Strategy', 'Roadmapping', 'Analytics', 'Stakeholder Management', '5+ years exp'],
        salary: '$120k - $170k',
        matchScore: 91,
        size: '100-200 employees',
        founded: 2018,
        website: 'www.productvision.io',
        benefits: ['Health Insurance', 'Stock Options', 'Remote Work', 'Unlimited PTO', 'Learning Budget']
    },
    // Customer Service
    {
        id: 21,
        name: 'SupportFirst Inc',
        industry: 'SaaS',
        location: 'Nashville, TN',
        jobTitle: 'Customer Success Manager',
        description: 'Ensure customer satisfaction and drive product adoption. Build long-term relationships with key accounts.',
        requirements: ['Customer Success', 'SaaS', 'Account Management', 'CRM', '4+ years exp'],
        salary: '$70k - $100k',
        matchScore: 85,
        size: '100-200 employees',
        founded: 2017,
        website: 'www.supportfirst.com',
        benefits: ['Health Insurance', 'Remote Work', 'Bonus', 'Career Growth']
    },
    // Social Media & Content
    {
        id: 22,
        name: 'SocialBuzz Marketing',
        industry: 'Marketing',
        location: 'Atlanta, GA',
        jobTitle: 'Social Media Manager',
        description: 'Manage social media strategy for multiple brands. Create engaging content and grow online communities.',
        requirements: ['Social Media', 'Content Creation', 'Analytics', 'Community Management', '3+ years exp'],
        salary: '$65k - $95k',
        matchScore: 84,
        size: '20-50 employees',
        founded: 2019,
        website: 'www.socialbuzz.agency',
        benefits: ['Health Insurance', 'Remote Work', 'Creative Freedom', 'Flexible Hours']
    },
    {
        id: 23,
        name: 'ContentCraft Media',
        industry: 'Marketing',
        location: 'Denver, CO',
        jobTitle: 'Content Writer',
        description: 'Create compelling content for blogs, websites, and marketing campaigns. SEO-focused writing for diverse clients.',
        requirements: ['Copywriting', 'SEO', 'Content Strategy', 'Editing', '3+ years exp'],
        salary: '$60k - $85k',
        matchScore: 76,
        size: '20-50 employees',
        founded: 2018,
        website: 'www.contentcraft.media',
        benefits: ['Health Insurance', 'Remote Work', 'Flexible Hours', 'Portfolio Building']
    }
];

// State Management
let currentUser = null;
let currentTab = 'business';
let currentTheme = 'light';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeEventListeners();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
}

// Event Listeners
function initializeEventListeners() {
    // Theme toggles
    const themeToggles = document.querySelectorAll('#themeToggle, #themeToggleDashboard, #themeToggleEmployee');
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', toggleTheme);
    });

    // Login tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            e.target.closest('.tab-btn').classList.add('active');
            currentTab = e.target.closest('.tab-btn').dataset.tab;
        });
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Logout buttons
    document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
    document.getElementById('logoutBtnEmployee')?.addEventListener('click', handleLogout);

    // Business dashboard navigation
    const businessNavLinks = document.querySelectorAll('#businessDashboard .nav-link');
    businessNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            businessNavLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            switchBusinessView(e.target.dataset.view);
        });
    });

    // Employee dashboard navigation
    const employeeNavLinks = document.querySelectorAll('#employeeDashboard .nav-link');
    employeeNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            employeeNavLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            switchEmployeeView(e.target.dataset.view);
        });
    });

    // Filters
    document.getElementById('skillFilter')?.addEventListener('change', filterTalent);
    document.getElementById('levelFilter')?.addEventListener('change', filterTalent);
    document.getElementById('industryFilter')?.addEventListener('change', filterCompanies);
    document.getElementById('matchFilter')?.addEventListener('change', filterCompanies);

    // Job Offers tabs
    const jobTabBtns = document.querySelectorAll('.job-tab-btn');
    jobTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            jobTabBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderJobOffers(e.target.dataset.status);
        });
    });

    // Profile page navigation
    document.getElementById('backToBusinessBtn')?.addEventListener('click', () => showPage('businessDashboard'));
    document.getElementById('backToEmployeeBtn')?.addEventListener('click', () => showPage('employeeDashboard'));
    document.getElementById('themeToggleProfile')?.addEventListener('click', toggleTheme);
    document.getElementById('themeToggleCompany')?.addEventListener('click', toggleTheme);
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (currentTab === 'business') {
        if (email === DEMO_CREDENTIALS.business.email && password === DEMO_CREDENTIALS.business.password) {
            currentUser = { type: 'business', email };
            showBusinessDashboard();
        } else {
            alert('Invalid credentials. Please use the demo credentials provided.');
        }
    } else {
        if (email === DEMO_CREDENTIALS.employee.email && password === DEMO_CREDENTIALS.employee.password) {
            currentUser = { type: 'employee', email };
            showEmployeeDashboard();
        } else {
            alert('Invalid credentials. Please use the demo credentials provided.');
        }
    }
}

function handleLogout() {
    currentUser = null;
    showPage('loginPage');
    document.getElementById('loginForm').reset();
}

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function showBusinessDashboard() {
    showPage('businessDashboard');
    renderTalentGrid(EMPLOYEES_DATA);
    renderApplicantsGrid(EMPLOYEES_DATA.filter(emp => emp.applied));
}

function showEmployeeDashboard() {
    showPage('employeeDashboard');
    renderCompaniesGrid(COMPANIES_DATA);
    renderMatchesGrid(COMPANIES_DATA.filter(comp => comp.matchScore >= 80));
}

// Business Dashboard Views
// Business Dashboard Views
function switchBusinessView(view) {
    document.querySelectorAll('#businessDashboard .dashboard-view').forEach(v => v.classList.remove('active'));
    if (view === 'browse') {
        document.getElementById('browseView').classList.add('active');
    } else if (view === 'applicants') {
        document.getElementById('applicantsView').classList.add('active');
        renderApplicantsGrid(EMPLOYEES_DATA.filter(emp => emp.applied));
    } else if (view === 'joboffers') {
        document.getElementById('jobOffersView').classList.add('active');
        renderJobOffers('open');
    }
}

function renderTalentGrid(employees) {
    const grid = document.getElementById('talentGrid');
    grid.innerHTML = employees.map(emp => createTalentCard(emp)).join('');
}

function renderApplicantsGrid(applicants) {
    const grid = document.getElementById('applicantsGrid');
    const sortedApplicants = [...applicants].sort((a, b) => b.matchScore - a.matchScore);
    grid.innerHTML = sortedApplicants.map(emp => createTalentCard(emp, true)).join('');
}

function renderJobOffers(status) {
    const container = document.getElementById('jobOffersContent');
    // For demo purposes, we'll use the first company's job openings
    const company = COMPANIES_DATA[0];
    const jobs = company.jobOpenings || [];

    // Filter jobs based on status (mocking closed jobs for demo)
    const displayJobs = status === 'open' ? jobs : [
        {
            id: 999,
            title: 'Legacy System Architect',
            description: 'Lead the migration of our legacy systems to modern cloud infrastructure.',
            requirements: ['Java', 'Spring', 'AWS', '10+ years exp'],
            salary: '$140k - $190k',
            applicants: 15,
            status: 'closed',
            matchScore: 0
        }
    ];

    container.innerHTML = displayJobs.map(job => `
        <div class="job-opening-card">
            <div class="job-opening-header">
                <div>
                    <h3 class="job-opening-title">${job.title}</h3>
                    <div class="job-opening-meta">
                        <span class="job-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                <circle cx="12" cy="7" r="4"/>
                            </svg>
                            ${job.applicants} applicants
                        </span>
                        ${status === 'open' ? `
                        <span class="job-meta-item match-score-badge">
                            ${job.matchScore}% Top Match
                        </span>
                        ` : '<span class="job-meta-item" style="color: var(--text-tertiary)">Closed</span>'}
                    </div>
                </div>
                <div class="job-opening-salary">${job.salary}</div>
            </div>
            <p class="job-opening-description">${job.description}</p>
            <div class="job-opening-requirements">
                <div class="requirements-label">Requirements</div>
                <div class="requirements-list">
                    ${job.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                </div>
            </div>
            <div class="job-card-actions" style="display: flex; gap: 1rem; margin-top: 1rem;">
                <button class="btn-profile-primary" style="flex: 1; padding: 0.75rem;" onclick="viewJobApplicants(${job.id})">
                    View Applicants
                </button>
                ${status === 'open' ? `
                <button class="btn-profile-secondary" style="flex: 1; padding: 0.75rem;" onclick="closeJobOffer(${job.id})">
                    Close Position
                </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function viewJobApplicants(jobId) {
    // Switch to applicants view and filter for this job (mock functionality)
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector('[data-view="applicants"]').classList.add('active');
    switchBusinessView('applicants');
}

function closeJobOffer(jobId) {
    if (confirm('Are you sure you want to close this position?')) {
        alert('Position closed successfully!');
        renderJobOffers('open');
    }
}

function createTalentCard(employee, showRecommended = false) {
    const initials = employee.name.split(' ').map(n => n[0]).join('');
    const isTopMatch = employee.matchScore >= 90;

    return `
        <div class="talent-card" onclick="viewEmployeeProfile(${employee.id})">
            ${showRecommended && isTopMatch ? '<div class="recommended-badge">Top Match</div>' : ''}
            <div class="talent-header">
                <div class="talent-avatar">${initials}</div>
                <div class="talent-info">
                    <div class="talent-name">${employee.name}</div>
                    <div class="talent-role">${employee.role}</div>
                    <span class="talent-level">${employee.level}</span>
                </div>
            </div>
            <div class="match-score">
                <div class="match-percentage">${employee.matchScore}%</div>
                <div class="match-label">Match Score</div>
            </div>
            <div class="talent-stats">
                <div class="stat-item">
                    <div class="stat-value">${employee.experience}</div>
                    <div class="stat-label">Years Exp</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${employee.projects}</div>
                    <div class="stat-label">Projects</div>
                </div>
            </div>
            <div class="talent-skills">
                <div class="skills-label">Skills</div>
                <div class="skills-list">
                    ${employee.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function filterTalent() {
    const skillFilter = document.getElementById('skillFilter').value;
    const levelFilter = document.getElementById('levelFilter').value;

    let filtered = EMPLOYEES_DATA;

    if (skillFilter !== 'all') {
        filtered = filtered.filter(emp =>
            emp.skills.some(skill => skill.toLowerCase().includes(skillFilter.toLowerCase()))
        );
    }

    if (levelFilter !== 'all') {
        filtered = filtered.filter(emp => emp.level.toLowerCase() === levelFilter);
    }

    renderTalentGrid(filtered);
}

// Employee Dashboard Views
function switchEmployeeView(view) {
    document.querySelectorAll('#employeeDashboard .dashboard-view').forEach(v => v.classList.remove('active'));
    if (view === 'companies') {
        document.getElementById('companiesView').classList.add('active');
    } else if (view === 'matches') {
        document.getElementById('matchesView').classList.add('active');
    }
}

function renderCompaniesGrid(companies) {
    const grid = document.getElementById('companiesGrid');
    grid.innerHTML = companies.map(comp => createCompanyCard(comp)).join('');
}

function renderMatchesGrid(matches) {
    const grid = document.getElementById('matchesGrid');
    const sortedMatches = [...matches].sort((a, b) => b.matchScore - a.matchScore);
    grid.innerHTML = sortedMatches.map(comp => createCompanyCard(comp, true)).join('');
}

function createCompanyCard(company, showMatch = false) {
    const initials = company.name.split(' ').map(n => n[0]).join('').substring(0, 2);

    return `
        <div class="company-card" onclick="viewCompanyProfile(${company.id})">
            <div class="company-header">
                <div class="company-logo">${initials}</div>
                <div class="company-info">
                    <div class="company-name">${company.name}</div>
                    <div class="company-industry">${company.industry}</div>
                    <div class="company-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                        </svg>
                        ${company.location}
                    </div>
                </div>
            </div>
            ${showMatch ? `
                <div class="match-score">
                    <div class="match-percentage">${company.matchScore}%</div>
                    <div class="match-label">Match Score</div>
                </div>
            ` : ''}
            <div class="job-title">${company.jobTitle}</div>
            <div class="job-description">${company.description}</div>
            <div class="company-requirements">
                <div class="requirements-label">Requirements</div>
                <div class="requirements-list">
                    ${company.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                </div>
            </div>
            <div class="company-footer">
                <div class="salary-range">${company.salary}</div>
                <button class="apply-btn" onclick="event.stopPropagation(); handleApply(${company.id})">Apply Now</button>
            </div>
        </div>
    `;
}

function filterCompanies() {
    const industryFilter = document.getElementById('industryFilter').value;
    const matchFilter = document.getElementById('matchFilter').value;

    let filtered = COMPANIES_DATA;

    if (industryFilter !== 'all') {
        filtered = filtered.filter(comp => comp.industry.toLowerCase() === industryFilter);
    }

    if (matchFilter === 'high') {
        filtered = filtered.filter(comp => comp.matchScore >= 80);
    } else if (matchFilter === 'medium') {
        filtered = filtered.filter(comp => comp.matchScore >= 60 && comp.matchScore < 80);
    }

    renderCompaniesGrid(filtered);
}

// Profile View Functions
function viewEmployeeProfile(employeeId) {
    const employee = EMPLOYEES_DATA.find(emp => emp.id === employeeId);
    if (!employee) return;

    const initials = employee.name.split(' ').map(n => n[0]).join('');

    const profileHTML = `
        <div class="profile-header">
            <div class="profile-avatar-large">${initials}</div>
            <div class="profile-name">${employee.name}</div>
            <div class="profile-title">${employee.role}</div>
            <span class="profile-level-badge">${employee.level} Level</span>
            <p class="profile-bio">${employee.bio}</p>
            <div class="profile-stats-row">
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${employee.matchScore}%</div>
                    <div class="profile-stat-label">Match Score</div>
                </div>
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${employee.experience}</div>
                    <div class="profile-stat-label">Years Experience</div>
                </div>
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${employee.projects}</div>
                    <div class="profile-stat-label">Projects Completed</div>
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
                Contact Information
            </div>
            <div class="profile-info-grid">
                <div class="profile-info-item">
                    <div class="profile-info-label">Email</div>
                    <div class="profile-info-value">${employee.email}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">Location</div>
                    <div class="profile-info-value">${employee.location}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">Experience Level</div>
                    <div class="profile-info-value">${employee.level}</div>
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="16 18 22 12 16 6"/>
                    <polyline points="8 6 2 12 8 18"/>
                </svg>
                Skills & Expertise
            </div>
            <div class="profile-skills-grid">
                ${employee.skills.map(skill => `<div class="profile-skill-item">${skill}</div>`).join('')}
            </div>
        </div>

        <div class="profile-action-buttons">
            <button class="btn-profile-primary" onclick="handleContactEmployee(${employee.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                </svg>
                Contact
            </button>
            <button class="btn-profile-secondary" onclick="handleSaveProfile(${employee.id})">Save Profile</button>
        </div>
    `;

    document.getElementById('employeeProfileContent').innerHTML = profileHTML;
    showPage('employeeProfile');
}

function viewCompanyProfile(companyId) {
    const company = COMPANIES_DATA.find(comp => comp.id === companyId);
    if (!company) return;

    const initials = company.name.split(' ').map(n => n[0]).join('').substring(0, 2);
    const yearsInBusiness = new Date().getFullYear() - company.founded;
    const totalOpenings = company.jobOpenings ? company.jobOpenings.filter(j => j.status === 'open').length : 1;
    const totalApplicants = company.jobOpenings ? company.jobOpenings.reduce((sum, j) => sum + (j.applicants || 0), 0) : 0;

    const profileHTML = `
        <div class="profile-header">
            <div class="profile-company-logo-large">${initials}</div>
            <div class="profile-name">${company.name}</div>
            <div class="profile-title">${company.industry}</div>
            <div class="profile-bio">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: inline; vertical-align: middle; margin-right: 8px;">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                </svg>
                ${company.location}
            </div>
            <div class="profile-stats-row">
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${yearsInBusiness}</div>
                    <div class="profile-stat-label">Years in Business</div>
                </div>
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${totalOpenings}</div>
                    <div class="profile-stat-label">Open Positions</div>
                </div>
                <div class="profile-stat-box">
                    <div class="profile-stat-value">${company.size}</div>
                    <div class="profile-stat-label">Company Size</div>
                </div>
            </div>
        </div>

        ${company.about ? `
        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                About ${company.name}
            </div>
            <p style="font-size: 1.05rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 1.5rem;">${company.about}</p>
            
            ${company.mission ? `
                <div style="margin-bottom: 1rem;">
                    <div style="font-weight: 700; font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.5rem;">🎯 Mission</div>
                    <div style="color: var(--text-secondary); line-height: 1.6;">${company.mission}</div>
                </div>
            ` : ''}
            
            ${company.culture ? `
                <div>
                    <div style="font-weight: 700; font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.5rem;">🌟 Culture</div>
                    <div style="color: var(--text-secondary); line-height: 1.6;">${company.culture}</div>
                </div>
            ` : ''}
        </div>
        ` : ''}

        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                Company Information
            </div>
            <div class="profile-info-grid">
                <div class="profile-info-item">
                    <div class="profile-info-label">Website</div>
                    <div class="profile-info-value">${company.website}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">Industry</div>
                    <div class="profile-info-value">${company.industry}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">Company Size</div>
                    <div class="profile-info-value">${company.size}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">Founded</div>
                    <div class="profile-info-value">${company.founded}</div>
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2v20M2 12h20"/>
                </svg>
                Benefits & Perks
            </div>
            <div class="profile-benefits-list">
                ${company.benefits.map(benefit => `
                    <div class="profile-benefit-item">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        ${benefit}
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="profile-section">
            <div class="profile-section-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
                Open Positions (${totalOpenings})
            </div>
            
            ${company.jobOpenings ? company.jobOpenings.filter(job => job.status === 'open').map(job => `
                <div class="job-opening-card">
                    <div class="job-opening-header">
                        <div>
                            <h3 class="job-opening-title">${job.title}</h3>
                            <div class="job-opening-meta">
                                <span class="job-meta-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                        <circle cx="12" cy="7" r="4"/>
                                    </svg>
                                    ${job.applicants} applicants
                                </span>
                                <span class="job-meta-item match-score-badge">
                                    ${job.matchScore}% Match
                                </span>
                            </div>
                        </div>
                        <div class="job-opening-salary">${job.salary}</div>
                    </div>
                    <p class="job-opening-description">${job.description}</p>
                    <div class="job-opening-requirements">
                        <div class="requirements-label">Requirements</div>
                        <div class="requirements-list">
                            ${job.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                        </div>
                    </div>
                    <button class="btn-apply-job" onclick="event.stopPropagation(); handleApplyToJob(${company.id}, ${job.id})">
                        Apply for this position
                    </button>
                </div>
            `).join('') : `
                <div class="job-opening-card">
                    <div class="job-opening-header">
                        <div>
                            <h3 class="job-opening-title">${company.jobTitle}</h3>
                            <div class="job-opening-meta">
                                <span class="job-meta-item match-score-badge">
                                    ${company.matchScore}% Match
                                </span>
                            </div>
                        </div>
                        <div class="job-opening-salary">${company.salary}</div>
                    </div>
                    <p class="job-opening-description">${company.description}</p>
                    <div class="job-opening-requirements">
                        <div class="requirements-label">Requirements</div>
                        <div class="requirements-list">
                            ${company.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                        </div>
                    </div>
                    <button class="btn-apply-job" onclick="event.stopPropagation(); handleApply(${company.id})">
                        Apply for this position
                    </button>
                </div>
            `}
        </div>

        <div class="profile-action-buttons">
            <button class="btn-profile-secondary" onclick="handleSaveCompany(${company.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                Save Company
            </button>
        </div>
    `;

    document.getElementById('companyProfileContent').innerHTML = profileHTML;
    showPage('companyProfile');
}

// Profile Action Handlers
function handleContactEmployee(employeeId) {
    const employee = EMPLOYEES_DATA.find(emp => emp.id === employeeId);
    alert(`Contact request sent to ${employee.name}!\n\nThey will receive your message at ${employee.email}`);
}

function handleSaveProfile(employeeId) {
    const employee = EMPLOYEES_DATA.find(emp => emp.id === employeeId);
    alert(`${employee.name}'s profile has been saved to your favorites!`);
}

function handleSaveCompany(companyId) {
    const company = COMPANIES_DATA.find(comp => comp.id === companyId);
    alert(`${company.name} has been saved to your favorites!`);
}

function handleApply(companyId) {
    const company = COMPANIES_DATA.find(c => c.id === companyId);
    alert(`Application submitted to ${company.name}!\n\nYou'll hear back from them soon.`);
}

function handleApplyToJob(companyId, jobId) {
    const company = COMPANIES_DATA.find(c => c.id === companyId);
    const job = company.jobOpenings.find(j => j.id === jobId);
    alert(`Application submitted for ${job.title} at ${company.name}!\n\nYou'll hear back from them soon.`);
}
