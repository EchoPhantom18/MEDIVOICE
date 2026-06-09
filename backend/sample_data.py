"""Structured seed discussions for the local MediVoice demo.

These are synthetic crowdsourced-discussion examples. They are not verified
clinical claims and should only be used to demonstrate the product workflow.
"""

SAMPLE_DISCUSSIONS = [
    {
        "treatment": "chemotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "Chemotherapy helped shrink my tumor after four cycles, but nausea, "
            "fatigue, appetite loss, and hair loss were hard. My oncologist also "
            "planned radiation therapy, and recovery felt closer to 6 weeks."
        ),
        "side_effects": ["nausea", "fatigue", "appetite loss", "hair loss"],
        "outcome_keywords": ["tumor shrinkage", "symptom improvement"],
        "recovery_timeline": "6 weeks",
        "combination_therapies": ["radiation therapy"],
        "platform": "Doctor Moderated Forum",
        "source_title": "Chemo and radiation patient discussion",
        "source_url": "https://example.org/oncology/chemo-radiation-discussion",
        "credibility_score": 0.86,
        "doctor_verified": True,
    },
    {
        "treatment": "chemotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "My chemotherapy cycles caused tiredness and nausea. Anti-nausea medicine "
            "helped, and scans showed partial response after 3 months."
        ),
        "side_effects": ["fatigue", "nausea"],
        "outcome_keywords": ["partial response", "symptom improvement"],
        "recovery_timeline": "3 months",
        "combination_therapies": ["anti-nausea medicine"],
        "platform": "Health Forum",
        "source_title": "Managing chemotherapy side effects",
        "source_url": "https://example.org/forums/managing-chemotherapy",
        "credibility_score": 0.78,
        "doctor_verified": False,
    },
    {
        "treatment": "chemotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "A comment claimed chemotherapy was unnecessary because a miracle cure "
            "had 100% success and no doctor needed. Other members flagged it."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Social Thread",
        "source_title": "Unsafe cancer treatment claim",
        "source_url": "https://example.org/social/unsafe-cancer-claim",
        "credibility_score": 0.32,
        "doctor_verified": False,
    },
    {
        "treatment": "chemotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "I wish I had known fatigue could last longer than expected after chemotherapy. "
            "Nobody told me insurance approval might delay the next cycle. I expected recovery "
            "in 2 weeks, but community reality felt closer to 3 months, and appetite loss was hard."
        ),
        "side_effects": ["fatigue", "appetite loss", "nausea"],
        "outcome_keywords": ["partial response", "care delay"],
        "recovery_timeline": "3 months",
        "combination_therapies": ["anti-nausea medicine"],
        "platform": "Health Forum",
        "source_title": "Chemotherapy reality check thread",
        "source_url": "https://example.org/forums/chemotherapy-reality-check",
        "credibility_score": 0.72,
        "doctor_verified": False,
    },
    {
        "treatment": "radiation therapy",
        "related_disease": "breast cancer",
        "patient_text": (
            "Radiation therapy after surgery caused skin irritation and fatigue, but "
            "my pain improved. The care team said the recovery period was about 4 weeks."
        ),
        "side_effects": ["skin irritation", "fatigue"],
        "outcome_keywords": ["pain reduction", "symptom improvement"],
        "recovery_timeline": "4 weeks",
        "combination_therapies": ["surgery"],
        "platform": "Medical Website",
        "source_title": "Breast cancer radiation recovery discussion",
        "source_url": "https://example.org/medical/radiation-recovery",
        "credibility_score": 0.88,
        "doctor_verified": True,
    },
    {
        "treatment": "radiation therapy",
        "related_disease": "cancer",
        "patient_text": (
            "Radiation therapy with chemotherapy made fatigue stronger, but scans "
            "showed tumor control around 2 months later."
        ),
        "side_effects": ["fatigue"],
        "outcome_keywords": ["tumor control"],
        "recovery_timeline": "2 months",
        "combination_therapies": ["chemotherapy"],
        "platform": "Support Group",
        "source_title": "Combined radiation and chemotherapy thread",
        "source_url": "https://example.org/support/radiation-chemo-thread",
        "credibility_score": 0.74,
        "doctor_verified": False,
    },
    {
        "treatment": "radiation therapy",
        "related_disease": "breast cancer",
        "patient_text": (
            "One unknown blog said radiation therapy has no side effects at all and "
            "cures instantly. Readers were told to verify with clinicians."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Unknown Blog",
        "source_title": "Unverified radiation claim",
        "source_url": "https://example.org/blog/unverified-radiation-claim",
        "credibility_score": 0.29,
        "doctor_verified": False,
    },
    {
        "treatment": "radiation therapy",
        "related_disease": "breast cancer",
        "patient_text": (
            "Nobody told me skin irritation could peak after sessions ended. I was not prepared "
            "for the tiredness, and I expected recovery in 2 weeks but felt it took 6 weeks."
        ),
        "side_effects": ["skin irritation", "fatigue"],
        "outcome_keywords": ["symptom improvement", "delayed recovery"],
        "recovery_timeline": "6 weeks",
        "combination_therapies": ["surgery"],
        "platform": "Support Group",
        "source_title": "Radiation expectations versus reality",
        "source_url": "https://example.org/support/radiation-expectations-reality",
        "credibility_score": 0.7,
        "doctor_verified": False,
    },
    {
        "treatment": "insulin therapy",
        "related_disease": "diabetes",
        "patient_text": (
            "Insulin therapy stabilized my blood sugar within 2 weeks. I had low "
            "blood sugar during exercise and mild weight gain, so the dose was adjusted."
        ),
        "side_effects": ["low blood sugar", "weight gain"],
        "outcome_keywords": ["blood sugar control", "dose adjustment"],
        "recovery_timeline": "2 weeks",
        "combination_therapies": ["meal planning"],
        "platform": "Medical Website",
        "source_title": "Starting insulin therapy discussion",
        "source_url": "https://example.org/medical/starting-insulin",
        "credibility_score": 0.9,
        "doctor_verified": True,
    },
    {
        "treatment": "insulin therapy",
        "related_disease": "diabetes",
        "patient_text": (
            "Basal insulin plus metformin improved fasting glucose after 1 month, "
            "but hypoglycemia happened when meals were delayed."
        ),
        "side_effects": ["low blood sugar"],
        "outcome_keywords": ["blood sugar control"],
        "recovery_timeline": "1 month",
        "combination_therapies": ["metformin"],
        "platform": "Health Forum",
        "source_title": "Basal insulin and metformin experience",
        "source_url": "https://example.org/forums/basal-insulin-metformin",
        "credibility_score": 0.82,
        "doctor_verified": False,
    },
    {
        "treatment": "insulin therapy",
        "related_disease": "diabetes",
        "patient_text": (
            "A viral post said insulin cures instantly and no doctor needed. People "
            "replied that insulin dosing must be supervised."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Reddit Discussion",
        "source_title": "Insulin misinformation discussion",
        "source_url": "https://example.org/reddit/insulin-misinformation",
        "credibility_score": 0.42,
        "doctor_verified": False,
    },
    {
        "treatment": "insulin therapy",
        "related_disease": "diabetes",
        "patient_text": (
            "I didn't expect low blood sugar during exercise after starting insulin therapy. "
            "I was not prepared for appetite changes, and the monthly cost was higher until "
            "insurance covered it."
        ),
        "side_effects": ["low blood sugar", "appetite changes"],
        "outcome_keywords": ["blood sugar control", "dose adjustment"],
        "recovery_timeline": "1 month",
        "combination_therapies": ["meal planning"],
        "platform": "Doctor Moderated Forum",
        "source_title": "Insulin expectations and exercise lows",
        "source_url": "https://example.org/diabetes/insulin-exercise-expectations",
        "credibility_score": 0.84,
        "doctor_verified": True,
    },
    {
        "treatment": "physiotherapy",
        "related_disease": "back pain",
        "patient_text": (
            "Physiotherapy and home exercises reduced back pain after 4 weeks. "
            "The first sessions caused soreness and muscle fatigue."
        ),
        "side_effects": ["soreness", "muscle fatigue"],
        "outcome_keywords": ["pain reduction", "mobility improvement"],
        "recovery_timeline": "4 weeks",
        "combination_therapies": ["home exercises"],
        "platform": "Doctor Moderated Forum",
        "source_title": "Back pain physiotherapy thread",
        "source_url": "https://example.org/rehab/back-pain-physio",
        "credibility_score": 0.87,
        "doctor_verified": True,
    },
    {
        "treatment": "physiotherapy",
        "related_disease": "arthritis",
        "patient_text": (
            "For arthritis, physiotherapy improved stiffness and walking confidence "
            "after 8 weeks. Stretching and strength training were used together."
        ),
        "side_effects": ["stiffness", "soreness"],
        "outcome_keywords": ["mobility improvement", "symptom improvement"],
        "recovery_timeline": "8 weeks",
        "combination_therapies": ["strength training", "stretching"],
        "platform": "Rehab Forum",
        "source_title": "Arthritis physiotherapy experience",
        "source_url": "https://example.org/rehab/arthritis-physiotherapy",
        "credibility_score": 0.8,
        "doctor_verified": False,
    },
    {
        "treatment": "physiotherapy",
        "related_disease": "back pain",
        "patient_text": (
            "An unknown blog advertised physiotherapy as a guaranteed cure for every "
            "injury with no side effects at all."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Unknown Blog",
        "source_title": "Overstated physiotherapy claim",
        "source_url": "https://example.org/blog/overstated-physio-claim",
        "credibility_score": 0.33,
        "doctor_verified": False,
    },
    {
        "treatment": "dialysis",
        "related_disease": "kidney failure",
        "patient_text": (
            "Dialysis helped manage fluid buildup from kidney failure. I had cramps "
            "and fatigue after sessions, and it took about 1 month to adjust."
        ),
        "side_effects": ["cramps", "fatigue"],
        "outcome_keywords": ["fluid control", "symptom management"],
        "recovery_timeline": "1 month",
        "combination_therapies": ["diet changes"],
        "platform": "Medical Website",
        "source_title": "Dialysis adjustment discussion",
        "source_url": "https://example.org/medical/dialysis-adjustment",
        "credibility_score": 0.89,
        "doctor_verified": True,
    },
    {
        "treatment": "dialysis",
        "related_disease": "kidney failure",
        "patient_text": (
            "Hemodialysis with blood pressure medication reduced swelling over "
            "6 weeks, but low blood pressure and itching were mentioned often."
        ),
        "side_effects": ["low blood pressure", "itching"],
        "outcome_keywords": ["swelling reduction", "fluid control"],
        "recovery_timeline": "6 weeks",
        "combination_therapies": ["blood pressure medication"],
        "platform": "Health Forum",
        "source_title": "Hemodialysis side effect discussion",
        "source_url": "https://example.org/forums/hemodialysis-side-effects",
        "credibility_score": 0.76,
        "doctor_verified": False,
    },
    {
        "treatment": "dialysis",
        "related_disease": "kidney failure",
        "patient_text": (
            "A social post said to stop prescribed medicine because a natural cure "
            "replaces treatment. Moderators warned this was dangerous."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Social Thread",
        "source_title": "Kidney failure misinformation warning",
        "source_url": "https://example.org/social/kidney-misinformation",
        "credibility_score": 0.31,
        "doctor_verified": False,
    },
    {
        "treatment": "dialysis",
        "related_disease": "kidney failure",
        "patient_text": (
            "I wish I had known dialysis scheduling and transport costs would affect daily life. "
            "Nobody told me recovery after sessions could include fatigue and cramps for weeks."
        ),
        "side_effects": ["fatigue", "cramps"],
        "outcome_keywords": ["fluid control", "routine adjustment"],
        "recovery_timeline": "2 months",
        "combination_therapies": ["diet changes"],
        "platform": "Health Forum",
        "source_title": "Dialysis daily reality discussion",
        "source_url": "https://example.org/forums/dialysis-daily-reality",
        "credibility_score": 0.73,
        "doctor_verified": False,
    },
    {
        "treatment": "immunotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "Immunotherapy led to tumor control after 3 months. I had fatigue, rash, "
            "and fever, and the oncology team monitored inflammation."
        ),
        "side_effects": ["fatigue", "rash", "fever", "inflammation"],
        "outcome_keywords": ["tumor control", "symptom improvement"],
        "recovery_timeline": "3 months",
        "combination_therapies": ["oncology monitoring"],
        "platform": "Known Health Organization",
        "source_title": "Immunotherapy patient discussion overview",
        "source_url": "https://example.org/organization/immunotherapy-discussion",
        "credibility_score": 0.91,
        "doctor_verified": True,
    },
    {
        "treatment": "immunotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "Immunotherapy with targeted therapy was described as slower than expected, "
            "with tiredness and skin rash improving after 6 months."
        ),
        "side_effects": ["fatigue", "rash"],
        "outcome_keywords": ["symptom improvement"],
        "recovery_timeline": "6 months",
        "combination_therapies": ["targeted therapy"],
        "platform": "Health Forum",
        "source_title": "Targeted therapy and immunotherapy thread",
        "source_url": "https://example.org/forums/immunotherapy-targeted",
        "credibility_score": 0.79,
        "doctor_verified": False,
    },
    {
        "treatment": "immunotherapy",
        "related_disease": "cancer",
        "patient_text": (
            "A blog post promised immunotherapy was a guaranteed cure with 100% "
            "success for all cancers. Readers questioned the claim."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Unknown Blog",
        "source_title": "Unverified immunotherapy promise",
        "source_url": "https://example.org/blog/immunotherapy-promise",
        "credibility_score": 0.28,
        "doctor_verified": False,
    },
    {
        "treatment": "cognitive behavioral therapy",
        "related_disease": "depression",
        "patient_text": (
            "Cognitive behavioral therapy helped me notice negative thought patterns "
            "after 6 weeks. Sessions sometimes caused emotional discomfort."
        ),
        "side_effects": ["emotional discomfort"],
        "outcome_keywords": ["mood improvement", "coping improvement"],
        "recovery_timeline": "6 weeks",
        "combination_therapies": ["mindfulness"],
        "platform": "Doctor Moderated Forum",
        "source_title": "CBT for depression discussion",
        "source_url": "https://example.org/mental-health/cbt-depression",
        "credibility_score": 0.86,
        "doctor_verified": True,
    },
    {
        "treatment": "cognitive behavioral therapy",
        "related_disease": "depression",
        "patient_text": (
            "CBT plus antidepressant medication improved routines over 3 months. "
            "Some people described temporary anxiety when practicing exercises."
        ),
        "side_effects": ["temporary anxiety"],
        "outcome_keywords": ["routine improvement", "mood improvement"],
        "recovery_timeline": "3 months",
        "combination_therapies": ["antidepressant medication"],
        "platform": "Health Forum",
        "source_title": "CBT and medication support thread",
        "source_url": "https://example.org/forums/cbt-medication-support",
        "credibility_score": 0.77,
        "doctor_verified": False,
    },
    {
        "treatment": "cognitive behavioral therapy",
        "related_disease": "depression",
        "patient_text": (
            "A social post said no doctor needed and therapy cures instantly. People "
            "responded that mental health care should be guided by professionals."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Social Thread",
        "source_title": "Unsafe depression advice thread",
        "source_url": "https://example.org/social/unsafe-depression-advice",
        "credibility_score": 0.35,
        "doctor_verified": False,
    },
    {
        "treatment": "antibiotic therapy",
        "related_disease": "bacterial infection",
        "patient_text": (
            "Antibiotic therapy improved fever and infection symptoms in 1 week. "
            "Nausea and diarrhea were mentioned, and hydration helped."
        ),
        "side_effects": ["nausea", "diarrhea"],
        "outcome_keywords": ["infection improvement", "fever reduction"],
        "recovery_timeline": "1 week",
        "combination_therapies": ["hydration"],
        "platform": "Medical Website",
        "source_title": "Antibiotic therapy recovery discussion",
        "source_url": "https://example.org/medical/antibiotic-recovery",
        "credibility_score": 0.88,
        "doctor_verified": True,
    },
    {
        "treatment": "antibiotic therapy",
        "related_disease": "bacterial infection",
        "patient_text": (
            "Antibiotics with a probiotic were discussed for stomach upset. Rash and "
            "yeast infection were also mentioned, with recovery around 2 weeks."
        ),
        "side_effects": ["rash", "yeast infection", "stomach upset"],
        "outcome_keywords": ["infection improvement"],
        "recovery_timeline": "2 weeks",
        "combination_therapies": ["probiotic"],
        "platform": "Health Forum",
        "source_title": "Antibiotics and stomach upset thread",
        "source_url": "https://example.org/forums/antibiotics-stomach-upset",
        "credibility_score": 0.75,
        "doctor_verified": False,
    },
    {
        "treatment": "antibiotic therapy",
        "related_disease": "bacterial infection",
        "patient_text": (
            "A blog claimed natural cure replaces treatment and antibiotics should be "
            "stopped. Commenters warned people to consult a doctor."
        ),
        "side_effects": [],
        "outcome_keywords": ["misleading claim"],
        "recovery_timeline": "unknown",
        "combination_therapies": [],
        "platform": "Unknown Blog",
        "source_title": "Unsafe antibiotic replacement claim",
        "source_url": "https://example.org/blog/unsafe-antibiotic-claim",
        "credibility_score": 0.3,
        "doctor_verified": False,
    },
]


DEFAULT_ADVANCED_FIELDS = {
    "age_group": "36-50",
    "region": "USA",
    "cost": "$400 insurance covered",
    "recovery_stage": "Month 1",
    "hidden_side_effects": [],
    "outcome": "moderate",
    "sentiment": "neutral",
    "combination_therapy": "",
}

ADVANCED_FIELD_OVERRIDES = {
    "Chemo and radiation patient discussion": {
        "age_group": "51-65",
        "region": "India",
        "cost": "INR 85000 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["brain fog", "sleep issues"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "radiation therapy",
        "patient_note": "I wish I had known about brain fog and sleep issues early.",
    },
    "Managing chemotherapy side effects": {
        "region": "USA",
        "cost": "$1200 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["appetite changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "anti-nausea medicine",
    },
    "Unsafe cancer treatment claim": {
        "region": "UK",
        "cost": "$0",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "The risky advice encouraged delayed treatment and ignored symptoms.",
    },
    "Chemotherapy reality check thread": {
        "age_group": "51-65",
        "region": "USA",
        "cost": "$1600 after insurance approval",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["brain fog", "appetite changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "anti-nausea medicine",
    },
    "Breast cancer radiation recovery discussion": {
        "age_group": "51-65",
        "region": "Canada",
        "cost": "$900 covered by insurance",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["sleep issues", "mood changes"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "surgery",
    },
    "Combined radiation and chemotherapy thread": {
        "region": "USA",
        "cost": "$1800 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["brain fog"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "chemotherapy",
    },
    "Unverified radiation claim": {
        "region": "India",
        "cost": "₹5000",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "Some readers said self-medication and skipped follow-up made things worse.",
    },
    "Radiation expectations versus reality": {
        "age_group": "51-65",
        "region": "Canada",
        "cost": "$1100 insurance covered",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["sleep issues"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "surgery",
    },
    "Starting insulin therapy discussion": {
        "age_group": "36-50",
        "region": "India",
        "cost": "₹3500 per month, insurance covered",
        "recovery_stage": "Week 1",
        "hidden_side_effects": ["sleep issues", "appetite changes"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "meal planning",
    },
    "Basal insulin and metformin experience": {
        "region": "USA",
        "cost": "$90 insurance covered",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["anxiety"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "metformin",
        "patient_note": "I wish I had known to ask about exercise-related lows.",
    },
    "Insulin misinformation discussion": {
        "region": "UK",
        "cost": "$0",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "A user mentioned missed medication after reading bad advice.",
    },
    "Insulin expectations and exercise lows": {
        "age_group": "36-50",
        "region": "USA",
        "cost": "$110 per month, insurance covered",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["appetite changes", "anxiety"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "meal planning",
    },
    "Back pain physiotherapy thread": {
        "age_group": "26-35",
        "region": "India",
        "cost": "₹1200 per session",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["sleep issues"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "home exercises",
    },
    "Arthritis physiotherapy experience": {
        "age_group": "51-65",
        "region": "Canada",
        "cost": "$70 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["mood changes"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "strength training",
    },
    "Overstated physiotherapy claim": {
        "region": "USA",
        "cost": "$40",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "One person called it a bad decision after skipped follow-up.",
    },
    "Dialysis adjustment discussion": {
        "age_group": "51-65",
        "region": "India",
        "cost": "INR 4500 per session, insurance covered",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["sleep issues", "mood changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "diet changes",
    },
    "Hemodialysis side effect discussion": {
        "region": "UK",
        "cost": "$300 covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["anxiety"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "blood pressure medication",
        "patient_note": "Some people wished they had known about availability concerns.",
    },
    "Kidney failure misinformation warning": {
        "region": "Canada",
        "cost": "$0",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "The post encouraged stopped prescribed medicine and self-medication.",
    },
    "Dialysis daily reality discussion": {
        "age_group": "51-65",
        "region": "USA",
        "cost": "$350 per session plus transport",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["sleep issues", "mood changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "diet changes",
    },
    "Immunotherapy patient discussion overview": {
        "age_group": "51-65",
        "region": "USA",
        "cost": "$2500 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["brain fog", "mood changes"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "oncology monitoring",
    },
    "Targeted therapy and immunotherapy thread": {
        "region": "Canada",
        "cost": "$1800 insurance covered",
        "recovery_stage": "Month 6",
        "hidden_side_effects": ["sleep issues", "appetite changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "targeted therapy",
        "patient_note": "Some said they would not choose again without asking more questions.",
    },
    "Unverified immunotherapy promise": {
        "region": "UK",
        "cost": "$100",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "The post risked delayed treatment and ignored symptoms.",
    },
    "CBT for depression discussion": {
        "age_group": "18-25",
        "region": "UK",
        "cost": "$80 insurance covered",
        "recovery_stage": "Month 1",
        "hidden_side_effects": ["anxiety", "sleep issues"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "mindfulness",
    },
    "CBT and medication support thread": {
        "age_group": "26-35",
        "region": "USA",
        "cost": "$150 insurance covered",
        "recovery_stage": "Month 3",
        "hidden_side_effects": ["mood changes"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "antidepressant medication",
    },
    "Unsafe depression advice thread": {
        "age_group": "18-25",
        "region": "India",
        "cost": "₹0",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "One user wrote I regret following advice that delayed treatment.",
    },
    "Antibiotic therapy recovery discussion": {
        "age_group": "26-35",
        "region": "India",
        "cost": "₹600",
        "recovery_stage": "Week 1",
        "hidden_side_effects": ["appetite changes"],
        "outcome": "positive",
        "sentiment": "positive",
        "combination_therapy": "hydration",
    },
    "Antibiotics and stomach upset thread": {
        "region": "Canada",
        "cost": "$35 covered by insurance",
        "recovery_stage": "Week 1",
        "hidden_side_effects": ["sleep issues"],
        "outcome": "moderate",
        "sentiment": "neutral",
        "combination_therapy": "probiotic",
        "patient_note": "A few users wished they had known about stomach upset.",
    },
    "Unsafe antibiotic replacement claim": {
        "region": "USA",
        "cost": "$20",
        "recovery_stage": "Day 1",
        "outcome": "negative",
        "sentiment": "negative",
        "patient_note": "The claim mentioned stopped prescribed medicine and self-medication.",
    },
}


for discussion in SAMPLE_DISCUSSIONS:
    advanced_fields = {
        **DEFAULT_ADVANCED_FIELDS,
        **ADVANCED_FIELD_OVERRIDES.get(discussion["source_title"], {}),
    }
    patient_note = advanced_fields.pop("patient_note", "")
    if patient_note:
        discussion["patient_text"] = f"{discussion['patient_text']} {patient_note}"
    discussion.update(advanced_fields)
    discussion["disease"] = discussion["related_disease"]
    if not discussion.get("combination_therapy"):
        discussion["combination_therapy"] = ", ".join(discussion.get("combination_therapies", []))
