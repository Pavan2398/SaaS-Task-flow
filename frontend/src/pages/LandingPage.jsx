import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layout, Shield, Zap, Sparkles, Globe, Users } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden transition-colors duration-300">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Layout className="h-6 w-6 text-primary" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-text-primary">TaskFlow</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <a href="#features" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Features</a>
                            <a href="#pricing" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Pricing</a>
                            <div className="flex items-center gap-4 ml-4">
                                <Link to="/login" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Login</Link>
                                <Link to="/signup" className="bg-primary hover:bg-primary-hover text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 ring-1 ring-white/10 dark:ring-0">
                                    Get Started
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-primary/20 text-primary text-sm font-medium mb-8 animate-float shadow-glow">
                        <Sparkles className="h-4 w-4" />
                        <span>v2.0 is now live</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-text-primary">
                        Manage Projects <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-pink-500 animate-gradient">
                            Without the Chaos
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-text-secondary leading-relaxed mb-10">
                        TaskFlow brings your team's work into one shared space. Streamline workflows, automate tedious tasks, and ship faster than ever before.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/signup" className="group flex items-center justify-center gap-2 bg-text-primary text-background px-8 py-4 rounded-full text-lg font-semibold transition-all hover:bg-text-secondary shadow-xl shadow-primary/10 hover:shadow-primary/20">
                            Start for Free
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform text-background" />
                        </Link>
                        <Link to="/login" className="flex items-center justify-center gap-2 bg-surface hover:bg-surface-hover text-text-primary px-8 py-4 rounded-full text-lg font-semibold transition-all border border-border hover:border-text-muted backdrop-blur-sm">
                            Live Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">Features</h2>
                        <p className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary">
                            Everything you need to ship
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Zap, title: 'Lightning Fast', desc: 'Built for speed with real-time updates. No more refreshing to see changes.' },
                            { icon: Shield, title: 'Bank-Grade Security', desc: 'Enterprise-ready security with role-based access control and encryption.' },
                            { icon: Layout, title: 'Intuitive Design', desc: 'A clean, distraction-free interface designed to help you focus on what matters.' },
                            { icon: Users, title: 'Team Collaboration', desc: 'Real-time comments, mentions, and notifications keep everyone in sync.' },
                            { icon: Globe, title: 'Work Anywhere', desc: 'Fully responsive design works perfectly on desktop, tablet, and mobile.' },
                            { icon: Sparkles, title: 'Smart Automation', desc: 'Automate repetitive tasks with custom workflows and triggers.' }
                        ].map((feature, idx) => (
                            <div key={idx} className="group p-8 bg-surface hover:bg-surface-hover rounded-3xl border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-background rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 border border-border">
                                    <feature.icon className="h-7 w-7 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
                                <p className="text-text-secondary leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 relative z-10 bg-surface/30 border-y border-border">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">Pricing</h2>
                        <p className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-4">
                            Simple, transparent pricing
                        </p>
                        <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                            Choose the perfect plan for your team. Use it free forever, upgrade when you need to.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Free Tier */}
                        <div className="relative p-8 bg-surface rounded-3xl border border-border flex flex-col">
                            <div className="mb-8">
                                <h3 className="text-lg font-medium text-text-secondary mb-2">Starter</h3>
                                <p className="text-4xl font-bold text-text-primary mb-4">$0 <span className="text-lg text-text-muted font-normal">/mo</span></p>
                                <p className="text-text-secondary text-sm">Perfect for individuals and side projects.</p>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                {['Up to 3 Projects', 'Unlimited Tasks', 'Basic Analytics', 'Community Support'].map((feat, i) => (
                                    <li key={i} className="flex items-center gap-3 text-text-secondary text-sm">
                                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/signup" className="w-full py-4 rounded-xl border border-border text-text-primary font-semibold text-center hover:bg-surface-hover transition-colors">
                                Get Started Free
                            </Link>
                        </div>

                        {/* Pro Tier - Highlighted */}
                        <div className="relative p-8 bg-primary/5 rounded-3xl border border-primary/50 flex flex-col shadow-2xl shadow-primary/10 scale-105 z-10">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-blue-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                            <div className="mb-8">
                                <h3 className="text-lg font-medium text-primary mb-2">Pro Team</h3>
                                <p className="text-4xl font-bold text-text-primary mb-4">$29 <span className="text-lg text-text-muted font-normal">/mo</span></p>
                                <p className="text-text-secondary text-sm">For growing teams that need more power.</p>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                {['Unlimited Projects', 'Advanced Analytics', 'Team Roles & Permissions', 'Priority Support', 'Custom Workflows'].map((feat, i) => (
                                    <li key={i} className="flex items-center gap-3 text-text-primary text-sm">
                                        <div className="bg-primary rounded-full p-0.5">
                                            <Check className="h-3 w-3 text-primary-foreground flex-shrink-0" />
                                        </div>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/signup" className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-center hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                                Start 14-Day Trial
                            </Link>
                        </div>

                        {/* Enterprise Tier */}
                        <div className="relative p-8 bg-surface rounded-3xl border border-border flex flex-col">
                            <div className="mb-8">
                                <h3 className="text-lg font-medium text-text-secondary mb-2">Enterprise</h3>
                                <p className="text-4xl font-bold text-text-primary mb-4">$99 <span className="text-lg text-text-muted font-normal">/mo</span></p>
                                <p className="text-text-secondary text-sm">Advanced security and control for large orgs.</p>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                {['Everything in Pro', 'SSO via SAML', 'Audit Logs', 'Dedicated Success Manager', 'SLA Guarantees'].map((feat, i) => (
                                    <li key={i} className="flex items-center gap-3 text-text-secondary text-sm">
                                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/signup" className="w-full py-4 rounded-xl border border-border text-text-primary font-semibold text-center hover:bg-surface-hover transition-colors">
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* CTA Section */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto bg-gradient-to-r from-primary to-blue-800 rounded-3xl p-12 text-center border border-primary/20 relative overflow-hidden">
                    {/* Decorative background */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-black/10 rounded-full blur-3xl"></div>

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Ready to transform how you work?</h2>
                    <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto relative z-10">
                        Join 10,000+ teams who use TaskFlow to deliver their best work.
                        Start your free trial today.
                    </p>
                    <div className="relative z-10">
                        <Link to="/signup" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full text-lg font-bold transition-all hover:bg-indigo-50 hover:scale-105 shadow-xl">
                            Get Started Now <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-background pt-20 pb-10 border-t border-border px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
                        <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <Layout className="h-6 w-6 text-primary" />
                                <span className="font-bold text-xl text-text-primary">TaskFlow</span>
                            </div>
                            <p className="text-text-secondary text-sm leading-relaxed">
                                Making project management effortless for teams of all sizes. Built with ❤️ for builders.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-6">Product</h4>
                            <ul className="space-y-4 text-sm text-text-secondary">
                                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-6">Resources</h4>
                            <ul className="space-y-4 text-sm text-text-secondary">
                                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-6">Company</h4>
                            <ul className="space-y-4 text-sm text-text-secondary">
                                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Legal</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-text-muted text-sm">
                            &copy; 2024 TaskFlow Inc. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="text-text-muted hover:text-text-primary transition-colors"><span className="sr-only">Twitter</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></a>
                            <a href="#" className="text-text-muted hover:text-text-primary transition-colors"><span className="sr-only">GitHub</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg></a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
