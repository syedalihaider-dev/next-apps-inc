export const offerings = {
    'mobile-app-development-services': {
        name: 'Mobile App', title: 'Custom mobile app development services',
        description: 'Plan an iOS or Android app with Next Apps. Explore cross-platform development, scope an MVP, and discuss the features your first release needs.',
        intro: 'What should someone be able to do on their phone? Book a visit, complete a delivery, or check an order. Start with that task and we can help you decide what belongs in your first release.',
        image: '/services/cross-platform-hand-mockup.png', imageAlt: 'Mobile application interface on a handheld phone',
        heading: 'Which kind of app fits your project?',
        options: [
            ['An MVP for a new product', 'Choose one audience and one task they should be able to finish end to end. A clickable prototype lets you test that flow before investing in accounts, payments, or a second platform.'],
            ['A cross-platform app', 'If your iOS and Android users need the same features, Flutter or React Native can share much of the implementation. Camera use, offline work, and device integrations still need testing on each platform.'],
            ['An app for a field team', 'Start with a real shift. What happens when a technician loses signal halfway through a job? Define what the phone should save locally and what the office should see when it reconnects.'],
        ],
        brief: 'Tell us who will use the app, the first task they need to complete, and whether you need iOS, Android, or both. Mention any existing backend or designs.',
        related: [['Explore Flutter development', '/services/flutter-app-development-services'], ['Explore iOS development', '/services/ios-app-development-services']],
    },
    'ai-workflow-automation-services': {
        name: 'AI Automation', title: 'AI workflow automation services',
        description: 'Explore AI workflow automation for lead intake, document processing, and support triage. Scope a pilot around your existing tools and a human review step.',
        intro: 'Show us a repetitive task your team handles by hand. We can help map the steps, connect the systems involved, and design a pilot you can evaluate on real examples.',
        image: '/services/project-planning.webp', imageAlt: 'Project planning and workflow design',
        heading: 'Where could automation help your team?',
        options: [
            ['Lead intake and CRM automation', 'A project inquiry arrives by email. A workflow can extract the requested service, draft a CRM record, and flag missing details for the person qualifying the lead.'],
            ['Document processing', 'For an invoice intake pilot, compare extracted amounts and references with what your team recorded by hand. Route unclear documents to a reviewer before sending data to accounting.'],
            ['Support ticket triage', 'Classify incoming requests, suggest an owner, and prepare a draft reply using your support material. An agent can review the draft and handle exceptions.'],
        ],
        brief: 'Describe one task, the tools it passes through, and how often it happens. A useful pilot has a baseline: minutes per task, corrections required, or time until someone responds.',
        related: [['Discuss a custom web application', '/services/web-application-development-services']],
    },
    'web-application-development-services': {
        name: 'Web App', title: 'Custom web application development services',
        description: 'Plan a customer portal, internal business tool, or SaaS MVP with Next Apps. Discuss user roles, API integrations, and the first workflow to build.',
        intro: 'A customer wants to check an order without calling. An operations team needs to approve requests without chasing spreadsheets. A custom web app gives each person a place to do the work in their browser.',
        image: '/services/prototype-demo.webp', imageAlt: 'Application prototype prepared for review',
        heading: 'What do your users need to do?',
        options: [
            ['Customer portal development', 'Give customers access to their own requests, files, or order status. Identify which records they should see and which system owns each record before designing the portal.'],
            ['Internal tools and API integration', 'Bring a recurring approval or reporting workflow into one place. Map who can make changes, how updates reach your existing systems, and what happens when a sync fails.'],
            ['SaaS MVP development', 'Define the first useful outcome for a paying customer. Scope onboarding, account permissions, and the core feature around that outcome before adding billing tiers or dashboards.'],
        ],
        brief: 'Describe the people who will sign in, the workflow they need, and the systems the app must connect to. An example spreadsheet or a sketch of the current process can help scope the first release.',
        related: [['Explore mobile web apps', '/services/mobile-web-app-development-services'], ['Explore workflow automation', '/services/ai-workflow-automation-services']],
    },
};
