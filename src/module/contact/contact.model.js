import mongoose from "mongoose";

// ----- Location Sub-Schema -----
const LocationSchema = new mongoose.Schema({
  officeType: {
    type: String,
    required: true,
  },
  officeTitle: {
    type: String,
  },
  address: {
    type: String,
    required: true,
  },
  city: { type: String, required: true },
  state: { type: String },
  postalCode: { type: String },
  country: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
});

// ----- Social Media Sub-Schema -----
const SocialMediaSchema = new mongoose.Schema({
  platform: {
    type: String, // Facebook, LinkedIn, Instagram, YouTube
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  icon: {
    type: String, // optional icon path or class
  },
});

// ----- Main Contact Schema -----
const ContactSchema = new mongoose.Schema(
  {
    contactTitle: {
      type: String,
      required: true,
    },

    contactSubtitle: {
      type: String,
    },

    contactImage: {
      type: String, // uploaded file path: /uploads/contact/banner.jpg
    },

    // Multiple office locations (Corporate, Branch, USA...)
    locations: [LocationSchema],

    // Multiple social media links
    socialMedia: [SocialMediaSchema],

    // General contact info
    email: { type: String },
    phone: { type: String },
  },
  { timestamps: true }
);

export const Contact = mongoose.model("Contact", ContactSchema);
