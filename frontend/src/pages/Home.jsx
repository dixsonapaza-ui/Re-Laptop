import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { BookOpen, Leaf, Users, ArrowRight, Laptop, Recycle, Settings, Send, Menu, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import {
  heroData,
  problemData,
  solutionData,
  benefitsData,
  processData,
  demoData,
  ctaData,
  contactData
} from '../mock';

const Home = () => {
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    interest: '',
    message: ''
  });

  const iconMap = {
    book: BookOpen,
    leaf: Leaf,
    users: Users
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, interest: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo pronto.",
    });
    setFormData({
      name: '',
      email: '',
      organization: '',
      interest: '',
      message: ''
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="relaptop-page">
      {/* Navigation */}
      <nav className="nav-header">
        <div className="nav-content">
          <div className="nav-logo">
            <Laptop className="logo-icon" />
            <span className="logo-text">Re-Laptop</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="nav-links-desktop">
            <button onClick={() => scrollToSection('mission')} className="nav-link">Misión</button>
            <button onClick={() => scrollToSection('solution')} className="nav-link">Solución</button>
            <button onClick={() => scrollToSection('impact')} className="nav-link">Impacto</button>
            <button onClick={() => scrollToSection('demo')} className="nav-link">Plataforma</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">Contacto</button>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="nav-links-mobile">
            <button onClick={() => scrollToSection('mission')} className="nav-link-mobile">Misión</button>
            <button onClick={() => scrollToSection('solution')} className="nav-link-mobile">Solución</button>
            <button onClick={() => scrollToSection('impact')} className="nav-link-mobile">Impacto</button>
            <button onClick={() => scrollToSection('demo')} className="nav-link-mobile">Plataforma</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link-mobile">Contacto</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in">{heroData.title}</h1>
          <p className="hero-subtitle animate-fade-in-delay-1">{heroData.tagline}</p>
          <p className="hero-description animate-fade-in-delay-2">{heroData.description}</p>
          <div className="hero-buttons animate-fade-in-delay-3">
            <Button onClick={() => scrollToSection('mission')} className="btn-primary btn-large">
              {heroData.ctaPrimary}
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button onClick={() => scrollToSection('contact')} variant="outline" className="btn-secondary btn-large">
              {heroData.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="mission" className="section-problem">
        <div className="container">
          <h2 className="section-title">{problemData.title}</h2>
          <div className="problem-grid">
            {problemData.points.map((point, index) => (
              <Card key={index} className="problem-card hover-lift">
                <CardHeader>
                  <CardTitle className="card-title-primary">{point.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="card-description">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="problem-image-container">
            <img 
              src="https://customer-assets.emergentagent.com/job_digital-bridge-2/artifacts/r680logq_laprecialadas.jpg" 
              alt="Laptops recicladas" 
              className="problem-image"
            />
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="section-solution">
        <div className="container">
          <h2 className="section-title">{solutionData.title}</h2>
          <p className="section-subtitle">{solutionData.subtitle}</p>
          <div className="solution-grid">
            {solutionData.features.map((feature, index) => (
              <Card key={index} className="solution-card hover-lift">
                <CardHeader>
                  <CardTitle className="card-title-secondary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="card-description">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="impact" className="section-benefits">
        <div className="container">
          <h2 className="section-title">{benefitsData.title}</h2>
          <div className="benefits-grid">
            {benefitsData.benefits.map((benefit, index) => {
              const IconComponent = iconMap[benefit.icon];
              return (
                <Card key={index} className="benefit-card hover-lift">
                  <CardHeader>
                    <div className="benefit-icon-wrapper">
                      <IconComponent className="benefit-icon" size={32} />
                    </div>
                    <CardTitle className="card-title-primary">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="card-description">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-process">
        <div className="container">
          <h2 className="section-title">{processData.title}</h2>
          <div className="process-timeline">
            {processData.steps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                {index < processData.steps.length - 1 && (
                  <div className="step-connector">
                    <ArrowRight className="connector-icon" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="section-demo">
        <div className="container">
          <h2 className="section-title">{demoData.title}</h2>
          <p className="section-subtitle">{demoData.subtitle}</p>
          <div className="demo-grid">
            {demoData.platforms.map((platform, index) => (
              <Card key={index} className="demo-card hover-lift">
                <div className="demo-image-wrapper">
                  <img 
                    src={platform.image} 
                    alt={platform.title} 
                    className="demo-image"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="card-title-primary">{platform.title}</CardTitle>
                  <CardDescription className="card-description">{platform.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-cta">
        <div className="container">
          <h2 className="section-title cta-title">{ctaData.title}</h2>
          <p className="section-subtitle cta-subtitle">{ctaData.description}</p>
          <div className="cta-grid">
            {ctaData.options.map((option, index) => (
              <Card key={index} className="cta-card hover-lift">
                <CardHeader>
                  <CardTitle className="card-title-primary">{option.title}</CardTitle>
                  <CardDescription className="card-description">{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => scrollToSection('contact')} className="btn-primary btn-full">
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-contact">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-header">
              <h2 className="section-title">{contactData.title}</h2>
              <p className="section-subtitle">{contactData.description}</p>
            </div>
            <Card className="contact-card">
              <CardContent className="contact-form-wrapper">
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <Label htmlFor="name">Nombre Completo</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Tu nombre"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="organization">Organización (opcional)</Label>
                    <Input
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      placeholder="Empresa o escuela"
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="interest">¿En qué estás interesado?</Label>
                    <Select onValueChange={handleSelectChange} value={formData.interest}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        {contactData.interestOptions.map((option, index) => (
                          <SelectItem key={index} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="form-group">
                    <Label htmlFor="message">Mensaje</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Cuéntanos más sobre tu interés..."
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="btn-primary btn-full btn-large">
                    Enviar Mensaje
                    <Send className="ml-2" size={18} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <Laptop size={32} />
                <span className="footer-logo-text">Re-Laptop</span>
              </div>
              <p className="footer-description">Proyecto social de R³ Tech</p>
              <p className="footer-tagline">Reutilizar · Reciclar · Reimaginar</p>
            </div>
            <div className="footer-links">
              <h4 className="footer-title">Enlaces</h4>
              <button onClick={() => scrollToSection('mission')} className="footer-link">Misión</button>
              <button onClick={() => scrollToSection('solution')} className="footer-link">Solución</button>
              <button onClick={() => scrollToSection('impact')} className="footer-link">Impacto</button>
              <button onClick={() => scrollToSection('demo')} className="footer-link">Plataforma</button>
            </div>
            <div className="footer-contact">
              <h4 className="footer-title">Contacto</h4>
              <p className="footer-text">¿Quieres ser parte del cambio?</p>
              <Button onClick={() => scrollToSection('contact')} className="btn-primary">
                Contáctanos
              </Button>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">© 2024 Re-Laptop · R³ Tech. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
