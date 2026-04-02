import Button from "../ui/Button";

const Hero = () => {
  return (
    <section className="bg-lightBlue py-24">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl font-bold text-primary mb-6">
            Supplier of New & Obsolete Automation Spare Parts
          </h1>
          <p className="text-gray-600 mb-6">
            Reliable sourcing of critical industrial automation components worldwide.
          </p>

          <div className="flex gap-4">
            <Button>Contact Us</Button>
            <Button variant="outline">View Catalog</Button>
          </div>
        </div>

        <div className="bg-gray-200 h-80 rounded-lg"></div>
      </div>
    </section>
  );
};

export default Hero;