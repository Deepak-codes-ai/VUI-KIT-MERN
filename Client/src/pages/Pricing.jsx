import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiStar, FiZap } from "react-icons/fi";
import { ServerURL } from "../App";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

const plans = [
  {
    name: "Free",
    amount: 0,
    aiCredits: 50,
    tag: "Get Started",
    description: "A simple way to explore AI-powered components.",
    features: [
      "50 AI Credits",
      "Access public components",
      "Preview & copy code",
      "Basic support",
    ],
    cta: "Start for Free",
    highlight: false,
  },

  {
    name: "Pro",
    amount: 99,
    aiCredits: 200,
    tag: "Most Popular",
    description: "More credits to build faster with no interruption.",
    features: [
      "200 AI Credits",
      "Save components",
      "Preview & export code",
      "Priority support",
    ],
    cta: "Buy for ₹99",
    highlight: true,
  },

  {
    name: "Premium",
    amount: 299,
    aiCredits: 750,
    tag: "Best Value",
    description: "Powerful AI generation for developers building at scale.",
    features: [
      "750 AI Credits",
      "Unlimited component saves",
      "Advanced AI generation",
      "Priority support",
      "Early access to new features",
    ],
    cta: "Buy for ₹299",
    highlight: false,
  },
];

const Pricing = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user.userData);

  // handling payment
  const handlePayment = async (plan) => {
    try {
      if (plan.amount === 0) {
        navigate("/generate");
        return;
      }

      const { data } = await axios.post(
        `${ServerURL}/api/payment/create`,
        {
          amount: plan.amount,
          aiCredits: plan.aiCredits,
        },
        {
          withCredentials: true,
        },
      );

      const order = data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Vui-kit",
        description: `${plan.name} Plan - ${plan.aiCredits} AI Credits`,
        order_id: order.id,

        prefill: {
          name: userData?.name || "",
          email: userData?.email || "",
        },

        theme: {
          color: "#ff7a18",
        },

        handler: async (response) => {
          try {
            const { data } = await axios.post(
              `${ServerURL}/api/payment/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                withCredentials: true,
              },
            );

            if (data.success) {
              alert("Payment successful! Credits added.");
              navigate("/generate");
            }
          } catch (error) {
            console.error("VERIFY ERROR:", error);
            alert(
              error.response?.data?.message || "Payment verification failed",
            );
          }
        },
      };

      if (!window.Razorpay) {
        alert("Razorpay failed to load. Please refresh the page.");
        return;
      }

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.error(response.error);
        alert(
          response.error?.description || "Payment failed. Please try again.",
        );
      });

      razorpay.open();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Unable to start payment");
    }
  };

  return (
    <div
      className="
        min-h-screen
        relative
        flex
        flex-col
        overflow-x-hidden
        text-white
        bg-gradient-to-br
        from-[#1f140c]
        via-[#2a1806]
        to-[#140d07]
      "
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background dots */}
      <div
        className="
          fixed inset-0 z-0 pointer-events-none
          bg-[radial-gradient(circle,rgba(255,200,120,0.06)_1px,transparent_1px)]
          bg-[size:26px_26px]
        "
      />

      {/* Top glow */}
      <div
        className="
          fixed
          top-0
          left-1/2
          -translate-x-1/2
          w-[min(700px,100vw)]
          h-64
          pointer-events-none
          blur-2xl
          bg-[radial-gradient(ellipse,rgba(255,140,0,0.16)_0%,transparent_80%)]
        "
      />

      {/* Main */}
      <main
        className="
          relative
          z-10
          w-full
          max-w-6xl
          mx-auto
          px-4
          sm:px-6
          py-24
          sm:py-28
        "
      >
        {/* Back Button */}
        <motion.button
          onClick={() => navigate("/generate")}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="
            absolute
            top-8
            left-4
            sm:left-6
            lg:left-8
            flex
            items-center
            gap-2
            text-sm
            text-white/45
            hover:text-white/80
            transition-colors
            bg-transparent
            border-none
            cursor-pointer
          "
        >
          <FiArrowLeft size={17} />
          <span>Back</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-14"
        >
          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              gap-2
              px-4
              py-1.5
              rounded-full
              mb-5
              text-xs
              sm:text-sm
              text-white/75
              border
            "
            style={{
              background: "rgba(255,122,24,0.08)",
              borderColor: "rgba(255,122,24,0.16)",
            }}
          >
            <FiZap size={17} className="text-[#ff9638]" />

            <span className="uppercase tracking-[2px]">AI Credits</span>
          </div>

          {/* Heading */}
          <h1
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-extrabold
              tracking-tight
              mb-3
              text-white
            "
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Simple{" "}
            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-r
                from-[#ff7a18]
                via-[#ff9638]
                to-[#ffb347]
              "
            >
              Pricing
            </span>
          </h1>

          <p className="text-sm sm:text-base text-white/45 max-w-lg mx-auto leading-relaxed">
            Get more AI credits and generate powerful UI components faster.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-5
            lg:gap-6
            items-stretch
          "
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -5,
                transition: { duration: 0.2 },
              }}
              className={`
                relative
                flex
                flex-col
                rounded-2xl
                p-5
                sm:p-6
                min-h-[480px]
                transition-all
                duration-300
                ${
                  plan.highlight
                    ? `
                      border
                      border-[#ff7a18]/40
                      shadow-[0_0_35px_rgba(255,122,24,0.12)]
                    `
                    : `
                      border
                      border-white/[0.08]
                      hover:border-white/[0.16]
                    `
                }
              `}
              style={{
                background: plan.highlight
                  ? "linear-gradient(145deg, rgba(255,122,24,0.12) 0%, rgba(255,179,71,0.035) 100%)"
                  : "rgba(255,255,255,0.035)",
              }}
            >
              {/* Popular Badge */}
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div
                    className="
                      flex
                      items-center
                      gap-1.5
                      px-4
                      py-1
                      rounded-full
                      bg-gradient-to-r
                      from-[#ff7a18]
                      to-[#ffb347]
                      text-black
                      text-[10px]
                      font-extrabold
                      uppercase
                      tracking-wider
                      whitespace-nowrap
                      shadow-[0_0_18px_rgba(255,140,0,0.35)]
                    "
                  >
                    <FiStar size={11} />
                    {plan.tag}
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div>
                {!plan.highlight && (
                  <p
                    className="
                      text-[10px]
                      sm:text-[11px]
                      uppercase
                      tracking-[2px]
                      text-[#ff9638]
                      font-bold
                      mb-3
                    "
                  >
                    {plan.tag}
                  </p>
                )}

                <h2 className="text-xl font-bold text-white mb-2">
                  {plan.name}
                </h2>

                <p className="text-sm text-white/40 leading-relaxed min-h-[42px]">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-7 flex items-end">
                <span className="text-sm text-white/40 mb-2 mr-1">₹</span>

                <span
                  className={`
                    text-4xl
                    sm:text-5xl
                    font-extrabold
                    leading-none
                    tracking-tight
                    ${
                      plan.highlight
                        ? `
                          text-transparent
                          bg-clip-text
                          bg-gradient-to-r
                          from-[#ff7a18]
                          to-[#ffb347]
                        `
                        : "text-white"
                    }
                  `}
                >
                  {plan.amount}
                </span>

                {plan.amount > 0 && (
                  <span className="text-xs text-white/30 mb-1.5 ml-1">
                    / plan
                  </span>
                )}
              </div>

              {/* Credits */}
              <div
                className="
                  flex
                  items-center
                  gap-3
                  mt-6
                  px-3
                  py-3
                  rounded-xl
                  bg-black/20
                  border
                  border-white/[0.06]
                "
              >
                <div
                  className="
                    w-9
                    h-9
                    rounded-lg
                    shrink-0
                    flex
                    items-center
                    justify-center
                    bg-gradient-to-br
                    from-[#ff7a18]
                    to-[#ffb347]
                    shadow-[0_0_12px_rgba(255,140,0,0.2)]
                  "
                >
                  <FiZap size={15} className="text-black" />
                </div>

                <div>
                  <p className="text-[11px] text-white/35">Included</p>

                  <p className="text-sm font-bold text-white/85">
                    {plan.aiCredits} AI Credits
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/[0.07] my-6" />

              {/* Features */}
              <div className="flex-1">
                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[1.5px]
                    font-bold
                    text-white/35
                    mb-4
                  "
                >
                  What's included
                </p>

                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-2.5"
                    >
                      <div
                        className="
                          w-5
                          h-5
                          mt-0.5
                          shrink-0
                          rounded-full
                          flex
                          items-center
                          justify-center
                          bg-[#ff7a18]/10
                          border
                          border-[#ff7a18]/20
                        "
                      >
                        <FiCheck size={11} className="text-[#ff9638]" />
                      </div>

                      <span className="text-sm text-white/55 leading-5">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <motion.button
                onClick={() => handlePayment(plan)}
                whileTap={{ scale: 0.97 }}
                className={`w-full mt-7 py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${
                  plan.highlight
                    ? "bg-gradient-to-r from-[#ff7a18] to-[#ffb347] text-black hover:shadow-[0_0_22px_rgba(255,140,0,0.35)]"
                    : "bg-white/[0.05] border border-white/[0.08] text-white/75 hover:bg-white/[0.09] hover:border-[#ff7a18]/30 hover:text-white"
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="
            text-center
            text-xs
            text-white/25
            mt-8
            px-4
          "
        >
          Choose a plan that fits your workflow. You can upgrade anytime.
        </motion.p>
      </main>
    </div>
  );
};

export default Pricing;
