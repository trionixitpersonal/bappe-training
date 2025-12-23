"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

function EmailForm({ onSubmit, isLoading }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    onSubmit(email);
  };

  return (
    <div className="box-border caret-transparent w-full mt-4 md:mt-6">
      <form className="box-border caret-transparent" onSubmit={handleSubmit}>
        <div className="flex flex-col w-full max-w-sm gap-2">
          <div className="flex items-center gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              disabled={isLoading}
              className={error ? "border-red-500" : ""}
            />
            <Button type="submit" variant="outline" disabled={isLoading}>
              {isLoading ? "Subscribing..." : "Subscribe"}
            </Button>
          </div>
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
      </form>
    </div>
  );
}

export default function NewsletterSignup() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (email) => {
    setIsLoading(true);
    try {
      // TODO: Replace with your actual API endpoint
      // const response = await fetch('/api/newsletter/subscribe', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });
      // if (!response.ok) throw new Error('Subscription failed');

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setIsSubscribed(true);
    } catch (error) {
      console.error("Subscription error:", error);
      // You can add toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-none box-border caret-transparent min-h-fit py-0 md:bg-[linear-gradient(0deg,rgb(232,249,241)_0%,rgb(254,237,237)_100%)] md:py-24">
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-10">
        <div className="bg-[linear-gradient(rgb(254,237,237),rgb(232,249,241))] box-border caret-transparent gap-x-4 flex flex-col grid-cols-[repeat(12,minmax(0px,1fr))] min-h-fit gap-y-4 overflow-hidden rounded-2xl md:gap-x-16 md:grid md:gap-y-16 md:rounded-lg">
          <div className="box-border caret-transparent col-end-[span_4] col-start-[span_4] min-h-fit">
            <div className="relative box-border caret-transparent hidden w-full overflow-hidden rounded-2xl md:block before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0),rgb(0,0,0))] before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[55%] before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-10 before:rounded-2xl before:border-separate before:bottom-0 before:inset-x-0 before:font-grotesk_regular">
              <div className="absolute items-center box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-2 z-20 px-4 py-5 bottom-0 inset-x-0">
                <div className="box-border caret-transparent min-h-0 min-w-0 mx-auto md:min-h-[auto] md:min-w-[auto]">
                  <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance text-white">
                    Bappe
                  </h1>
                </div>
                <div className="text-white text-xs box-border caret-transparent tracking-[0.35px] leading-4 min-h-fit min-w-0 text-center font-grotesk_medium md:min-w-[auto]">
                  <p className="box-border caret-transparent tracking-[0.25px] md:tracking-[0.35px]">
                    Founder and CEO of Bappe Training
                  </p>
                </div>
              </div>
              <div className="box-border caret-transparent">
                <Image
                  width={400}
                  height={400}
                  src="/imgs/head-shot_1.jpg"
                  alt="Founder and CEO of Bappe Training"
                  className="box-border caret-transparent max-w-full w-full rounded-2xl"
                />
              </div>
            </div>
            <div className="relative box-border caret-transparent block w-full overflow-hidden rounded-2xl md:hidden before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0),rgb(0,0,0))] before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[55%] before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-10 before:rounded-2xl before:border-separate before:bottom-0 before:inset-x-0 before:font-grotesk_regular"></div>
          </div>
          <div className="box-border caret-transparent col-end-[span_8] col-start-[span_8] min-h-fit pb-5 px-4 md:pl-2 md:pr-0 md:pb-0">
            <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit font-grotesk_medium md:text-6xl md:leading-[68px]">
              <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
                Become 1% Better Every Day
              </h2>
            </div>
            <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit mt-4 font-grotesk_medium md:text-xl md:leading-6 md:mt-6">
              <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                Upgrade Your Mind. Elevate Your Life. Shape the Future.
              </p>
            </div>
            <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit my-4 md:mt-6 md:mb-12">
              <p className="box-border caret-transparent">
                <span className="box-border caret-transparent">
                  Welcome to Bappe Training Daily. We'll send you the latest
                  breakthroughs in personal growth, performance, and
                  transformation—straight to your inbox
                </span>
              </p>
            </div>
            <div className="box-border caret-transparent max-w-xl min-h-fit w-full">
              <div className="box-border caret-transparent h-full w-full">
                {!isSubscribed ? (
                  <div className="box-border caret-transparent">
                    <EmailForm
                      onSubmit={handleSubscribe}
                      isLoading={isLoading}
                    />
                    <div className="box-border caret-transparent min-h-fit">
                      <div className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-fit mt-4">
                        <p className="box-border caret-transparent">
                          Your data is safe with us. Unsubscribe anytime.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="box-border caret-transparent h-full w-full">
                    <div className="box-border caret-transparent min-h-fit">
                      <div className="box-border caret-transparent tracking-[0.25px] leading-5 min-h-fit font-grotesk_medium">
                        <p className="box-border caret-transparent">
                          Thank you for subscribing!
                        </p>
                      </div>
                      <div className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-fit mt-4">
                        <p className="box-border caret-transparent">
                          Stay tuned for updates straight to your inbox!
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
