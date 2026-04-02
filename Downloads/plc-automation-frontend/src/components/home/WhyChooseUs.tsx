import React from "react";
import Section from "../ui/Section";
import Card from "../ui/Card";

const WhyChooseUs: React.FC = () => {
  return (
    <Section title="Why Choose PLC Automation?" light>
      <div className="grid md:grid-cols-3 gap-8">
        <Card
          title="Certified Quality"
          description="Every part is verified before shipment."
        />
        <Card
          title="Fast Turnaround"
          description="Rapid response to urgent procurement needs."
        />
        <Card
          title="Global Shipping"
          description="Worldwide logistics coverage."
        />
      </div>
    </Section>
  );
};

export default WhyChooseUs;