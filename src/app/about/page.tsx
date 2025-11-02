import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Users, Award, Target, Rocket, Lightbulb, Mail } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">About Trinova Innovation</h1>
              <p className="text-lg text-muted-foreground">
                A new startup dedicated to transforming safety through cutting-edge innovation. 
                We're committed to protecting people and ensuring safe environments for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px]">
                <Image
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80"
                  alt="Our Mission"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Our Mission</h2>
                <p className="text-muted-foreground">
                  At Trinova Innovation, our mission is to create intelligent, reliable, and accessible safety solutions that empower individuals and communities. We aim to bridge innovation and simplicity, making protection seamless and accessible for everyone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our Core Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold">Safety First</h3>
                <p className="text-sm text-muted-foreground">
                  We prioritize safety above all else, ensuring every product meets the highest standards
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold">Quality Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Uncompromising commitment to delivering premium, certified safety equipment
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold">Customer Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Building lasting relationships through exceptional service and support
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Continuously evolving to meet the changing needs of modern safety
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose Trinova?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Fresh perspective meets cutting-edge technology
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-4 p-6 rounded-lg bg-card border">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Fresh Innovation</h3>
                <p className="text-muted-foreground">
                  As a new startup, we bring fresh ideas and modern approaches to safety, 
                  unburdened by outdated practices and ready to innovate.
                </p>
              </div>

              <div className="space-y-4 p-6 rounded-lg bg-card border">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Cutting-Edge Technology</h3>
                <p className="text-muted-foreground">
                  We leverage the latest technologies and materials to create safety equipment that's 
                  not just compliant, but superior in protection and comfort.
                </p>
              </div>

              <div className="space-y-4 p-6 rounded-lg bg-card border">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Personalized Service</h3>
                <p className="text-muted-foreground">
                  As a growing company, we provide personalized attention to every customer, 
                  ensuring your specific safety needs are met with care and expertise.
                </p>
              </div>

              <div className="space-y-4 p-6 rounded-lg bg-card border">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Passionate Team</h3>
                <p className="text-muted-foreground">
                  Our team is driven by a genuine passion for safety, bringing enthusiasm 
                  and dedication to every product we develop and every customer we serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Meet Our Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The passionate individuals driving Trinova Innovation forward
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Akash Sahu - Founder */}
              <div className="text-center space-y-4">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/akash-1761904954288.jpg?width=8000&height=8000&resize=contain"
                    alt="Akash Sahu"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Akash Sahu</h3>
                  <p className="text-primary font-medium">Founder</p>
                </div>
              </div>

              {/* Pragati Patel - Co-founder & Web Developer */}
              <div className="text-center space-y-4">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/progati-1761904959467.jpg?width=8000&height=8000&resize=contain"
                    alt="Pragati Patel"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Pragati Patel</h3>
                  <p className="text-primary font-medium">Co-Founder & Web Developer</p>
                </div>
              </div>

              {/* Arpit Kushwaha - Co-founder & Web Developer */}
              <div className="text-center space-y-4">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/arpit-1761904947241.jpg?width=8000&height=8000&resize=contain"
                    alt="Arpit Kushwaha"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Arpit Kushwaha</h3>
                  <p className="text-primary font-medium">Co-Founder & Web Developer</p>
                </div>
              </div>

              {/* Vaibhav Anand - Web Developer */}
              <div className="text-center space-y-4 lg:col-start-2">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/vaibhav-1761904961708.jpg?width=8000&height=8000&resize=contain"
                    alt="Vaibhav Anand"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Vaibhav Anand</h3>
                  <p className="text-primary font-medium">Web Developer</p>
                </div>
              </div>

              {/* Varnika Tripathi - App Developer */}
              <div className="text-center space-y-4">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/varnika-1761904965872.jpg?width=8000&height=8000&resize=contain"
                    alt="Varnika Tripathi"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Varnika Tripathi</h3>
                  <p className="text-primary font-medium">App Developer</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl font-bold text-center">Our Story</h2>
              <p className="text-muted-foreground">
                Trinova Innovation was founded with a clear vision: to revolutionize safety 
                through innovation and quality. As a new startup, we're embarking on an exciting journey 
                to become a trusted name in safety equipment.
              </p>
              <p className="text-muted-foreground">
                Our journey began when our founders witnessed firsthand the critical importance of 
                proper safety equipment in preventing accidents. This experience ignited a 
                passion for creating superior safety solutions that would truly protect people.
              </p>
              <p className="text-muted-foreground">
                We're building Trinova Innovation from the ground up with a commitment to excellence, 
                innovation, and safety. Our goal is to serve everyone with safety equipment they 
                can trust and rely on.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Get in Touch</h2>
              <p className="text-muted-foreground">
                Have questions or need assistance? We'd love to hear from you.
              </p>
              <div className="flex items-center justify-center space-x-3 text-lg">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <a 
                  href="mailto:contact@trinovainnovation.com" 
                  className="text-primary hover:underline font-medium"
                >
                  contact@trinovainnovation.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}