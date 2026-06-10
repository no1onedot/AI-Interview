import { CheckIcon } from "lucide-react";

export const pricingData = [
    {
        title: "Starter",
        price: 0,
        features: [
            {
                name: "5 AI Mock Interviews",
                icon: CheckIcon,
            },
            {
                name: "Basic Feedback",
                icon: CheckIcon,
            },
            {
                name: "Behavioral Questions",
                icon: CheckIcon,
            },
            {
                name: "Progress Tracking",
                icon: CheckIcon,
            },
            {
                name: "Community Support",
                icon: CheckIcon,
            },
        ],
        buttonText: "Get Started",
    },
    {
        title: "Pro",
        price: 19,
        mostPopular: true,
        features: [
            {
                name: "Unlimited Mock Interviews",
                icon: CheckIcon,
            },
            {
                name: "Advanced AI Feedback",
                icon: CheckIcon,
            },
            {
                name: "Technical Interview Prep",
                icon: CheckIcon,
            },
            {
                name: "Role-Specific Questions",
                icon: CheckIcon,
            },
            {
                name: "Performance Analytics",
                icon: CheckIcon,
            },
            {
                name: "Priority Support",
                icon: CheckIcon,
            }
        ],
        buttonText: "Upgrade Now",
    },
    {
        title: "Premium",
        price: 49,
        features: [
            {
                name: "Everything in Pro",
                icon: CheckIcon,
            },
            {
                name: "Company-Specific Interviews",
                icon: CheckIcon,
            },
            {
                name: "Resume Review",
                icon: CheckIcon,
            },
            {
                name: "Personalized Career Guidance",
                icon: CheckIcon,
            },
            {
                name: "24/7 Premium Support",
                icon: CheckIcon,
            }
        ],
        buttonText: "Go Premium",
    }
];