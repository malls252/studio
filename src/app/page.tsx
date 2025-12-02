'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/auth-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, LogIn, Edit } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/icons';

export default function LandingPage() {
  const { signIn } = useAuth();

  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
  const featureImage1 = PlaceHolderImages.find(
    (img) => img.id === 'feature-1'
  );
  const featureImage2 = PlaceHolderImages.find(
    (img) => img.id === 'feature-2'
  );
  const featureImage3 = PlaceHolderImages.find(
    (img) => img.id === 'feature-3'
  );

  const features = [
    {
      icon: <LogIn className="h-8 w-8 text-primary" />,
      title: 'Seamless Authentication',
      description: 'Log in instantly and securely with your Google account. No new passwords to remember.',
      image: featureImage3
    },
    {
      icon: <Edit className="h-8 w-8 text-primary" />,
      title: 'Intuitive Schedule Editor',
      description: 'Easily add, edit, and manage your study sessions with our user-friendly schedule builder.',
      image: featureImage1
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: 'Personalized Dashboard',
      description: 'View your entire week at a glance on a clean, organized dashboard. Stay on top of your learning goals.',
      image: featureImage2
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter font-headline text-primary">
                Organize Your Learning. Unleash Your Potential.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                EduPlanner is a modern, intuitive platform designed to help you
                structure your study schedule, track your progress, and achieve
                academic excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" onClick={signIn} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Get Started for Free
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-background-muted py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">
                Everything You Need to Succeed
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our platform is packed with features to make learning management simple and effective.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="overflow-hidden transition-transform hover:-translate-y-2 hover:shadow-xl">
                  {feature.image && (
                     <div className="aspect-video relative w-full">
                       <Image
                          src={feature.image.imageUrl}
                          alt={feature.image.description}
                          data-ai-hint={feature.image.imageHint}
                          fill
                          className="object-cover"
                       />
                     </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-4">
                        {feature.icon}
                        <CardTitle className="text-xl font-headline">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="container mx-auto px-4 py-20 md:py-32 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to take control of your studies?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Join EduPlanner today and transform the way you learn. It's free forever.
            </p>
            <div className="mt-8">
                <Button size="lg" onClick={signIn} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Start Planning Now
                </Button>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="h-5 w-5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} EduPlanner. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
