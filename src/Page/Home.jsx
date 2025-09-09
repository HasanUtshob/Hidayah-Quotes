import React from "react";
import { Link } from "react-router";
import Hero from "../Components/Hero";
import Section from "../Components/Section";
import QuoteCard from "../Components/QuoteCard";
import CategoryCard from "../Components/CategoryCard";
import StatsCard from "../Components/StatsCard";
import CallToAction from "../Components/CallToAction";
import Footer from "../Components/Footer";

const Home = () => {
  const categories = [
    { name: "Faith & Belief", icon: "🤲", count: 45 },
    { name: "Character & Morals", icon: "💎", count: 38 },
    { name: "Patience & Perseverance", icon: "🌱", count: 32 },
    { name: "Gratitude", icon: "🙏", count: 28 },
    { name: "Knowledge & Wisdom", icon: "📚", count: 41 },
    { name: "Prayer & Worship", icon: "🕌", count: 35 },
  ];

  const stats = [
    { value: "219", title: "Total Quotes" },
    { value: "1.2K", title: "Active Users" },
    { value: "15", title: "Categories" },
    { value: "4.8", title: "User Rating" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <Hero
        title="Hidayah Quotes"
        subtitle="Discover wisdom and guidance through beautiful Islamic quotes from the Quran and Sunnah"
        primaryButtonText="Explore Quotes"
        primaryButtonLink="/quotes"
        secondaryButtonText="Share a Quote"
        secondaryButtonLink="/add-quote"
      />

      {/* Featured Quotes Section */}
      <Section
        title="Featured Quotes"
        subtitle="Inspiring words to guide your daily life"
      >
        <QuoteCard limit={6} />
      </Section>

      {/* Categories Section */}
      <Section
        title="Browse by Category"
        subtitle="Find quotes that speak to your heart"
        backgroundColor="bg-gray-100"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              name={category.name}
              icon={category.icon}
              count={category.count}
            />
          ))}
        </div>
      </Section>

      {/* Stats Section */}
      <Section
        title="Our Community"
        subtitle="Growing together in faith and wisdom"
        backgroundColor="bg-gradient-to-r from-green-600 to-blue-600"
        titleColor="text-white"
        subtitleColor="text-white opacity-90"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <StatsCard key={index} value={stat.value} title={stat.title} />
          ))}
        </div>
      </Section>

      {/* Call to Action Section */}
      <Section>
        <CallToAction
          title="Share Your Favorite Islamic Quote"
          description="Help others find guidance and inspiration by sharing meaningful quotes from the Quran and Sunnah"
          primaryButtonText="Add a Quote"
          primaryButtonLink="/add-quote"
          secondaryButtonText="Join Our Community"
          secondaryButtonLink="/registration"
        />
      </Section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
