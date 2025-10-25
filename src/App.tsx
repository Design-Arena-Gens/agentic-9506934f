import { useState } from 'react'
import { Dog, Scissors, Heart, Star, Phone, Mail, MapPin, Clock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import './App.css'

function App() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      title: "Full Grooming",
      price: "$65-$95",
      description: "Complete grooming package including bath, haircut, nail trim, and ear cleaning",
      features: ["Bath with premium shampoo", "Breed-specific haircut", "Nail trimming & filing", "Ear cleaning", "Teeth brushing", "Cologne spritz"]
    },
    {
      title: "Bath & Brush",
      price: "$45-$65",
      description: "Refresh your pup with a thorough bath and brush out",
      features: ["Premium shampoo & conditioner", "Thorough brushing", "Nail trimming", "Ear cleaning", "Blow dry & styling", "Bandana or bow"]
    },
    {
      title: "Puppy's First Groom",
      price: "$35-$50",
      description: "Gentle introduction to grooming for puppies under 6 months",
      features: ["Gentle bath", "Light trim", "Nail introduction", "Positive reinforcement", "Treats & patience", "Photo keepsake"]
    },
    {
      title: "Specialty Services",
      price: "Varies",
      description: "Additional services to keep your dog looking and feeling great",
      features: ["Teeth cleaning", "De-shedding treatment", "Flea & tick treatment", "Paw pad treatment", "Creative grooming", "Nail polish"]
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Best groomer in town! My golden retriever always comes out looking amazing and so happy. The staff is incredibly gentle and caring.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "I've been bringing my poodle here for 3 years. They always do an excellent job and my dog actually gets excited when we pull up!",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      text: "Professional, caring, and affordable. They handled my anxious rescue dog with such patience and love. Highly recommend!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dog className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">Pawfect Grooming</span>
          </div>
          <div className="hidden md:flex gap-6">
            <a href="#services" className="text-gray-600 hover:text-blue-600 transition">Services</a>
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a>
            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition">Reviews</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</a>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">Book Now</Button>
        </nav>
      </header>

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1611173622933-0f2f2e2b3f8a?w=1920&h=1080&fit=crop" 
            alt="Happy dog after grooming with pink towel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Your Dog Deserves the Best</h1>
          <p className="text-xl md:text-2xl mb-8">Professional grooming services with love and care</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
              <Phone className="mr-2" /> Call Now
            </Button>
            <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
              View Services
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Tailored grooming packages for every pup</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className={`cursor-pointer transition-all hover:shadow-xl ${activeService === index ? 'ring-2 ring-blue-600' : ''}`}
                onClick={() => setActiveService(index)}
              >
                <CardHeader>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-2xl font-bold text-blue-600">{service.price}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-blue-50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581887936036-0b0c5e0f3d8b?w=800&h=600&fit=crop" 
                alt="Dog being groomed on blue towel"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Choose Pawfect Grooming?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-blue-600 rounded-full p-3 h-fit">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Caring Professionals</h3>
                    <p className="text-gray-600">Our certified groomers treat every dog with love and patience, ensuring a stress-free experience.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-600 rounded-full p-3 h-fit">
                    <Scissors className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Expert Techniques</h3>
                    <p className="text-gray-600">We use breed-specific grooming techniques and premium products for the best results.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-600 rounded-full p-3 h-fit">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">5-Star Experience</h3>
                    <p className="text-gray-600">Rated the best grooming salon in the area with hundreds of happy customers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1528846104175-67d3ca6d9e80?w=600&h=800&fit=crop" 
                alt="Professional groomer brushing dog"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1597603413826-8fba0e3f7d1e?w=600&h=800&fit=crop" 
                alt="Small groomed dog"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1527526029430-319f10814151?w=600&h=800&fit=crop" 
                alt="Dog with red bow after grooming"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Don't just take our word for it</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">Verified Customer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-blue-600 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
              <p className="text-xl mb-8">Ready to give your pup the royal treatment? Book an appointment today!</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  <span className="text-lg">(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6" />
                  <span className="text-lg">hello@pawfectgrooming.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6" />
                  <span className="text-lg">123 Main Street, Anytown, ST 12345</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6" />
                  <div>
                    <p className="text-lg">Monday - Friday: 8am - 6pm</p>
                    <p className="text-lg">Saturday: 9am - 5pm</p>
                    <p className="text-lg">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 text-gray-800">
              <h3 className="text-2xl font-bold mb-6">Book an Appointment</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="(555) 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Dog's Name & Breed</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="Max - Golden Retriever" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Service</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                    <option>Full Grooming</option>
                    <option>Bath & Brush</option>
                    <option>Puppy's First Groom</option>
                    <option>Specialty Services</option>
                  </select>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
                  Request Appointment
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dog className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">Pawfect Grooming</span>
          </div>
          <p className="text-gray-400 mb-4">Making tails wag since 2015</p>
          <p className="text-gray-500 text-sm">&copy; 2024 Pawfect Grooming. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
