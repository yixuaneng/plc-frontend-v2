import React from "react";
import Section from "../ui/Section";
import Card from "../ui/Card";

const Services: React.FC = () => {
  return (
    <Section title="What We Do">
      <div className="grid md:grid-cols-3 gap-8">
        <Card
          title="New Automation Parts"
          description="Sourcing brand-new OEM components globally."
        />
        <Card
          title="Obsolete Parts"
          description="Hard-to-find and discontinued automation components."
        />
        <Card
          title="Global Supplier Network"
          description="Strong partnerships with trusted manufacturers."
        />
      </div>
    </Section>
  );
};

export default Services;