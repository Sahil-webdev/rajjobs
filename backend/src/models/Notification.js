const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: true 
    },
    category: { 
      type: String, 
      required: true,
      enum: [
        'SSC',
        'UPSC',
        'Railway',
        'Defence',
        'Teacher',
        'Banking',
        'Army',
        'Police',
        'PSC & Civil Services',
        'State PSC',
        'Medical & Healthcare',
        'Engineering',
        'Judiciary & Court',
        'Forest & Wildlife',
        'Agriculture',
        'Post Office',
        'PSU',
        'Research & Science',
        'Clerk & Office',
        'Municipal & Local Government',
        'Cooperative & Insurance',
        'Apprenticeship',
        '10th Pass Jobs',
        '12th Pass Jobs',
        'Graduation Jobs',
        'Post Graduation Jobs',
        'ITI / Diploma Jobs',
        'Direct Recruitment (सीधी भर्ती)',
        'Contractual Jobs',
        'Permanent Government Jobs',
        'Central Government Jobs',
        'Other'
      ]
    },
    link: { 
      type: String, 
      required: true 
    },
    date: { 
      type: Date, 
      default: Date.now 
    },
    isActive: { 
      type: Boolean, 
      default: true 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', NotificationSchema);
