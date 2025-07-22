import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useLocation, Link } from "wouter";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ amount, service }: { amount: number; service: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/success?redirect=calendly`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      // Redirect to Calendly immediately after successful payment
      window.location.href = "https://calendly.com/rfavors";
      toast({
        title: "Payment Successful",
        description: "Redirecting to schedule your consultation...",
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-dark-charcoal/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-6">
        <PaymentElement />
      </div>
      
      <motion.button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-gradient-to-r from-neon-purple to-electric-blue text-white py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 disabled:opacity-50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isProcessing ? "Processing..." : `Pay $${amount} - Book Deep Dive`}
      </motion.button>
      
      <p className="text-center text-gray-400 text-sm">
        Secure payment powered by Stripe
      </p>
    </form>
  );
};

export default function Checkout() {
  const [location] = useLocation();
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  
  // Extract query parameters
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const amount = parseInt(searchParams.get('amount') || '149');
  const service = searchParams.get('service') || 'deep-dive-consultation';

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { 
      amount: amount,
      service: service 
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error creating payment intent:', error);
        setLoading(false);
      });
  }, [amount, service]);

  if (loading) {
    return (
      <div className="min-h-screen bg-deep-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-neon-cyan border-t-transparent rounded-full mb-4 mx-auto" />
          <p className="text-white">Setting up secure payment...</p>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-deep-black flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">Payment Setup Error</h2>
          <p className="text-gray-300 mb-6">There was an issue setting up the payment. Please try again.</p>
          <Link href="/" className="bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black py-2 px-6 rounded-lg font-semibold">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-deep-black">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-deep-black via-dark-charcoal to-deep-black"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_70%)]"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-6 text-neon-cyan hover:text-electric-blue transition-colors">
              ← Back to Portfolio
            </Link>
            <h1 className="text-4xl font-bold text-white mb-4">
              Premium A.I. Deep Dive Consultation
            </h1>
            <div className="bg-gradient-to-r from-neon-purple/20 to-electric-blue/20 border border-neon-purple rounded-xl p-6">
              <h2 className="text-2xl font-bold text-neon-purple mb-2">${amount} - 1 Hour Session</h2>
              <p className="text-gray-300">Includes written action plan + tools checklist</p>
            </div>
          </div>

          {/* Payment Form */}
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm amount={amount} service={service} />
          </Elements>

          {/* Features */}
          <div className="mt-8 bg-dark-charcoal/30 border border-gray-700/30 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">What's Included:</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <i className="fas fa-check text-neon-cyan mr-3"></i>
                1-hour focused consultation session
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-neon-cyan mr-3"></i>
                Comprehensive A.I. audit of your business
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-neon-cyan mr-3"></i>
                Written action plan with prioritized steps
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-neon-cyan mr-3"></i>
                Custom tools checklist for your industry
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-neon-cyan mr-3"></i>
                Email follow-up with resources and links
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}