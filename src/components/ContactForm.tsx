/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import toast from "react-hot-toast";

import { Building2, Phone, Mail, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FormSchema = z.object({
  name: z.string().min(5, "Name must be at least 5 characters"),
  email: z
    .string()
    .email("Invalid email")
    .regex(/@.*\..*com$/, "Email must be a valid .com"),
  phone: z
    .string()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
});

type FormValues = z.infer<typeof FormSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await axios.post("/api/formSubmission", data);
      toast.success("Form submitted successfully!");
      reset();
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || "Something went wrong. Try again."
      );
    }
  };

  return (
    <section className="py-16 px-6 lg:px-8 my-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-medium font-sora text-white mb-4 leading-tight">
                Connect with us. We value your input.
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Together, we can create amazing digital experiences. Let&apos;s
                start today.
              </p>
            </div>

            <div className="space-y-6 font-inter">
              {/* Head Office */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Head Office
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    B-28 , h-6 , guru gian vihar , Ludhiana, Punjab, India
                    <br />
                    New York, USA
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Phone
                  </h3>
                  <p className="text-gray-300">+91 6283155598</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Email
                  </h3>
                  <p className="text-gray-300">info@vrsasolution.agency</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div className="bg-gray-800 rounded-2xl px-6 py-12 ">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <h2 className="font-sora text-white text-center text-2xl">
                Fill the form
              </h2>

              {/* Name */}
              <div>
                <Label htmlFor="name" className="sr-only">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Your Name"
                  {...register("name")}
                  className="h-14 text-lg border-gray-600 rounded-xl focus:border-blue-500 focus:ring-blue-500 bg-gray-700 text-white placeholder:text-gray-400 font-sora"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email" className="sr-only">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  {...register("email")}
                  className="h-14 text-lg border-gray-600 rounded-xl focus:border-blue-500 focus:ring-blue-500 bg-gray-700 text-white placeholder:text-gray-400 font-sora"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <Label htmlFor="phone" className="sr-only">
                  Phone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="10-digit phone"
                  {...register("phone")}
                  className="h-14 text-lg border-gray-600 rounded-xl focus:border-blue-500 focus:ring-blue-500 bg-gray-700 text-white placeholder:text-gray-400 font-sora"
                />
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold flex items-center justify-center font-inter"
              >
                {isSubmitting ? (
                  <p className="flex items-center gap-3">
                    Submitting
                    <Loader2 className="w-6 h-6 mr-2 animate-spin text-white" />
                  </p>
                ) : (
                  <>
                    Submit
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

              <p className="text-gray-400 text-center text-sm">
                We will reach out to you within 24 hours on working days
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
