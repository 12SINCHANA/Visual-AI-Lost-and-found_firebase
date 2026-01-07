import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {PlaceHolderImages} from "@/lib/placeholder-images";

export default function Home() {
  const featureImages = PlaceHolderImages.filter(p => ['keys', 'wallet', 'phone'].includes(p.id));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-center py-20 md:py-32 bg-secondary/50">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-foreground">
              Lost Something? Find It with FindEm.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Our revolutionary AI-powered visual search helps you reconnect with your lost belongings. Just upload a photo and let us do the rest.
            </p>
            <Button asChild size="lg">
              <Link href="/search">
                Start Your Search <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
                    <p className="text-muted-foreground mt-2">A simple three-step process to find what you've lost.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <span className="text-primary font-bold text-2xl">1</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Upload a Photo</h3>
                        <p className="text-muted-foreground">Take a picture of a similar item or the location where you lost yours.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <span className="text-primary font-bold text-2xl">2</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Add Details</h3>
                        <p className="text-muted-foreground">Provide the category and location to narrow down the search.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                           <span className="text-primary font-bold text-2xl">3</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Get Matches</h3>
                        <p className="text-muted-foreground">Our AI analyzes our database and shows you the top potential matches.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Image Gallery Section */}
        <section className="py-20 md:py-24 bg-secondary/50">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Find Anything, Anywhere</h2>
                    <p className="text-muted-foreground mt-2">From keys to wallets, our AI is trained to find a variety of items.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featureImages.map((item) => (
                        <div key={item.id} className="relative rounded-lg overflow-hidden aspect-video group shadow-lg">
                            <Image
                                src={item.imageUrl}
                                alt={item.description}
                                fill
                                style={{objectFit: 'cover'}}
                                data-ai-hint={item.imageHint}
                                className="transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <h3 className="text-white text-xl font-bold capitalize">{item.id}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} FindEm. All rights reserved.</p>
      </footer>
    </div>
  );
}
