// Questions and wording for the HSC results analysis form.
// The safest way to change this file is on the form itself: open the form, scroll to the bottom,
// choose "Edit questions", make your changes and press "Download questions.js". Then replace this file.
// If you edit by hand: change only the text inside the quotation marks, keep every "id" as it is
// (the id ties a saved answer to its question), and wrap words in **two asterisks** to make them bold.
window.HSC_FORM = {
 "title": "HSC results analysis",
 "year": "2026",
 "subtitle": "Dashboard questions, question-by-question analysis and a 2027 goal · Sydney Secondary College Blackwattle Bay",
 "footnote": "Completed with the HSC results analysis form, Sydney Secondary College Blackwattle Bay. Core questions are the minimum for one meeting; optional questions go deeper. Figures from the Results Analysis report are built from question means and are not NESA figures.",
 "sections": [
  {
   "title": "2026 at a glance",
   "blocks": [
    {
     "t": "meta",
     "fields": [
      {
       "id": "subject",
       "label": "Subject",
       "ph": "for example Business Studies"
      },
      {
       "id": "faculty",
       "label": "Faculty"
      },
      {
       "id": "date",
       "label": "Meeting date"
      },
      {
       "id": "facil",
       "label": "Facilitator"
      },
      {
       "id": "rec",
       "label": "Recorder"
      }
     ]
    },
    {
     "t": "meta",
     "fields": [
      {
       "id": "students",
       "label": "Students"
      },
      {
       "id": "male",
       "label": "Male"
      },
      {
       "id": "female",
       "label": "Female"
      },
      {
       "id": "avghsc",
       "label": "Avg HSC"
      },
      {
       "id": "medhsc",
       "label": "Median HSC"
      },
      {
       "id": "avgatar",
       "label": "Avg Ind. ATAR"
      },
      {
       "id": "medatar",
       "label": "Median Ind. ATAR"
      },
      {
       "id": "nswhsc",
       "label": "NSW HSC Avg"
      },
      {
       "id": "nswatar",
       "label": "NSW Indicative ATAR Avg"
      }
     ]
    }
   ]
  },
  {
   "title": "How to use this form",
   "blocks": [
    {
     "t": "text",
     "text": "This form turns your 2026 results into one goal for 2027 and two or three actions. It draws on two sources: the **Subject Dashboard** (scores, bands, individual students and the assessment program) and the subject’s **2026 Results Analysis report** (every examination question against the state)."
    },
    {
     "t": "bullets",
     "items": [
      "**Core** questions take one faculty meeting of about 60 minutes. Answer these first.",
      "**Optional** questions go deeper. Open them where a core answer surprises you, or in a second meeting.",
      "**Before the meeting,** each teacher completes the predictions alone.",
      "**Two rules:** describe what the data shows before explaining why, and finish with one goal, not five.",
      "**Small cohorts:** with fewer than 10 students, treat every figure as a description of one year, not a trend.",
      "**Saving:** your answers are kept in this browser as you type. Nothing is sent anywhere. Use **Save progress file** to move your work to another computer or share it with a colleague, and **Create PDF** when you finish."
     ]
    }
   ]
  },
  {
   "title": "Before the meeting: predict",
   "blocks": [
    {
     "t": "core",
     "text": "Write your answers before opening the dashboard or the report. Surprises are where to look first."
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q01",
       "q": "Was our cohort ahead of or behind the state, and by about how many marks?"
      },
      {
       "id": "q02",
       "q": "Which topic or section will be our strongest against the state?"
      },
      {
       "id": "q03",
       "q": "Which question or skill will be our weakest?"
      },
      {
       "id": "q04",
       "q": "Which teaching choice from this year do I expect made the biggest difference?"
      }
     ]
    }
   ]
  },
  {
   "title": "Using Graham Wright’s Data",
   "blocks": []
  },
  {
   "title": "Part 1: Overall achievement (Subject Dashboard)",
   "blocks": [
    {
     "t": "core",
     "text": "All questions in Part 1 are core."
    },
    {
     "t": "text",
     "style": "screen",
     "text": "Each heading names a chart and the dashboard tab it sits on. Add the charts that carry your argument, rather than all of them."
    },
    {
     "t": "chart",
     "id": "c0",
     "name": "HSC scores and bands",
     "where": "(Achievement tab of the Subject Dashboard)",
     "lead": "What is the spread of HSC and Indicative ATAR scores, how does it sit against NSW, and are there discernible differences according to gender?"
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q05",
       "q": "Is the spread of HSC scores what you would expect of the cohort?"
      },
      {
       "id": "q06",
       "q": "Are the highest HSC scores as high as you’d hoped and expected?"
      }
     ]
    },
    {
     "t": "chart",
     "id": "c1",
     "name": "Band achievement against NSW",
     "where": "(Achievement tab of the Subject Dashboard)",
     "lead": "How did band achievement in this subject compare to NSW overall?"
    },
    {
     "t": "chart",
     "id": "c2",
     "name": "Band achievement against NSW over time",
     "where": "(Over Time tab of the Subject Dashboard)",
     "lead": "Is band achievement for this cohort what we would expect, how does that compare to recent years, and how does it sit against NSW?"
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q07",
       "q": "Does band achievement in 2026 match with your expectations of how students could have achieved?"
      }
     ]
    },
    {
     "t": "chart",
     "id": "c3",
     "name": "Each student’s subject spread (the yellow dot chart)",
     "where": "(Students tab of the Subject Dashboard)",
     "lead": "How well are students served in this subject compared to their others?"
    },
    {
     "t": "text",
     "text": "How well were students served in this subject in 2026? How well were students served if they were higher achievers, middle achievers and lower achievers (if these groupings make sense for this cohort), and would you like to see improvement for any of them?"
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q08",
       "q": "How well were students served in general:"
      },
      {
       "id": "q09",
       "q": "Higher achievers:"
      },
      {
       "id": "q10",
       "q": "Middle achievers:"
      },
      {
       "id": "q11",
       "q": "Lower achievers:"
      }
     ]
    },
    {
     "t": "chart",
     "id": "c4",
     "name": "School assessment against the HSC exam",
     "where": "(Assessment tab of the Subject Dashboard)",
     "lead": ""
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q12",
       "q": "How accurate a predictor of HSC exam achievement was the assessment program? Are you happy with where this is at? If you would like to see improvement, what might be helpful to consider?"
      }
     ]
    }
   ]
  },
  {
   "title": "Part 2: Question by question (Results Analysis report)",
   "blocks": [
    {
     "t": "text",
     "style": "note",
     "text": "Use the subject’s 2026 Results Analysis report. It shows the school and state mean for every question. It does not show individual students, classes or which options were chosen."
    },
    {
     "t": "heading",
     "text": "The headline",
     "note": "(page 1 of the report: the four tiles and the summary)"
    },
    {
     "t": "core",
     "text": "Complete the sentence. The estimated mean is built from question means and is not a NESA figure."
    },
    {
     "t": "box",
     "id": "headline",
     "label": "Our headline sentence:",
     "text": "Our 2026 cohort of ___ students finished ___ marks (ahead of / behind / level with) the state, mainly because of ___.",
     "ph": "Write your headline sentence"
    },
    {
     "t": "optional",
     "title": "Go deeper",
     "items": [
      {
       "id": "q13",
       "q": "Is the gap spread across the paper, or concentrated in one or two questions? If you removed the largest gap, would the headline change?"
      },
      {
       "id": "q14",
       "q": "Which section is furthest from the state, in either direction?"
      },
      {
       "id": "q15",
       "q": "Does this headline agree with the HSC scores and bands in Part 1?"
      }
     ]
    },
    {
     "t": "heading",
     "text": "Where marks were won",
     "note": "(the strengths in the summary and the green rows of the every-question table)"
    },
    {
     "t": "core",
     "text": "Answer both."
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q16",
       "q": "Which questions or parts were furthest ahead of the state? What do they share: topic, skill, question type or outcome?"
      },
      {
       "id": "q17",
       "q": "Which one practice must we protect in 2027 because it is working? Name the task, resource, unit order or routine."
      }
     ]
    },
    {
     "t": "optional",
     "title": "Go deeper",
     "items": [
      {
       "id": "q18",
       "q": "Was the state also high on these questions? If so, the question was easy for everyone and our lead is smaller than it looks."
      },
      {
       "id": "q19",
       "q": "Is there a question we expected to be a strength that was only level with the state?"
      }
     ]
    },
    {
     "t": "heading",
     "text": "Where marks were lost",
     "note": "(the problem-question pages, the red and orange rows, and the patterns pages)"
    },
    {
     "t": "core",
     "text": "Choose up to three questions, favouring the largest gaps behind the state and the highest mark value. Read the paper and the marking guidelines for each."
    },
    {
     "t": "table",
     "id": "lost",
     "head": [
      "Question",
      "What it asked",
      "Our best explanation",
      "Evidence we have or need"
     ],
     "rows": 3,
     "widths": [
      14,
      26,
      32,
      28
     ]
    },
    {
     "t": "optional",
     "title": "Go deeper",
     "items": [
      {
       "id": "q20",
       "q": "Do the weakest questions share a topic, a skill, a question type, a command verb or an outcome?"
      },
      {
       "id": "q21",
       "q": "Is each weakness one of knowledge (content not known), skill (calculation, reading a source, comparison), technique (not answering the verb) or question wording?"
      },
      {
       "id": "q22",
       "q": "The report’s “likely error” lines and next steps are inferences from means, not from student answers. Which do you agree with, and which do you doubt?"
      },
      {
       "id": "q23",
       "q": "Does the trends report show the same topic, verb or question type behind the state in earlier years?"
      }
     ]
    },
    {
     "t": "heading",
     "text": "How far can we trust the numbers?",
     "note": ""
    },
    {
     "t": "core",
     "text": "Check each finding you want to act on. A single gap on a single question is a prompt to look, not a finding."
    },
    {
     "t": "table",
     "id": "trust",
     "head": [
      "Finding we want to act on",
      "Cohort or group size",
      "Seen in other questions or years?",
      "Confidence (low / medium / high)"
     ],
     "rows": 2,
     "widths": [
      40,
      18,
      22,
      20
     ]
    },
    {
     "t": "optional",
     "title": "Go deeper",
     "items": [
      {
       "id": "q24",
       "q": "One student is about 100 divided by the cohort size, in percentage points, on a one-mark question. How much would one or two students change this finding?"
      },
      {
       "id": "q25",
       "q": "For optional questions, the state figure is for state students who chose the same question. Does that change how we read the gap?"
      },
      {
       "id": "q26",
       "q": "What would class-level results or student scripts tell us that the dashboard and the report cannot?"
      }
     ]
    },
    {
     "t": "heading",
     "text": "Why might this have happened?",
     "note": ""
    },
    {
     "t": "core",
     "text": "Treat each explanation as a hypothesis to test. Keep the ones the faculty can change and park the rest."
    },
    {
     "t": "table",
     "id": "why",
     "head": [
      "Hypothesis",
      "Could we change it?",
      "How we would test it"
     ],
     "rows": 3,
     "widths": [
      44,
      20,
      36
     ]
    },
    {
     "t": "optional",
     "title": "Prompts for hypotheses",
     "items": [
      {
       "id": "q27",
       "q": "Teaching and sequence: when was the weakest topic taught, how long did it get, and how often was it revisited?"
      },
      {
       "id": "q28",
       "q": "Practice: how often did students practise the question type that went badly, timed and with feedback against the marking guidelines?"
      },
      {
       "id": "q29",
       "q": "Assessment: do our school tasks use the same command terms, mark values and stimulus types as the HSC paper? (See the assessment chart in Part 1.)"
      },
      {
       "id": "q30",
       "q": "Syllabus: is the weak content new, changed or heavily skills-based, and did we adjust for it?"
      },
      {
       "id": "q31",
       "q": "Students: did one group (a class, a course pattern, attendance) account for most of the gap?"
      },
      {
       "id": "q32",
       "q": "Luck of the paper: was the question unusual in format or context, and did the state also find it hard?"
      }
     ]
    }
   ]
  },
  {
   "title": "What next?",
   "blocks": [
    {
     "t": "core",
     "text": "Draw on both parts. Rows marked optional can wait for a second meeting."
    },
    {
     "t": "qa",
     "items": [
      {
       "id": "q35",
       "q": "Are there areas you just want to maintain student achievement? (Start from your practice to protect in Part 2.)"
      },
      {
       "id": "q36",
       "q": "Are there areas you want to see incremental improvement?"
      },
      {
       "id": "q37",
       "q": "Are there areas you want to see significant improvement?"
      },
      {
       "id": "q38",
       "q": "What are your top few priorities for this subject over the next 12 months? Things you have influence over in your faculty and classrooms."
      },
      {
       "id": "q33",
       "q": "Are there things in the preliminary course you’d like to change to see students better prepared for the HSC course?",
       "optional": true
      },
      {
       "id": "q34",
       "q": "Are there considerations for junior secondary to see students better prepared for their HSC studies?",
       "optional": true
      }
     ]
    }
   ]
  },
  {
   "title": "One goal for 2027",
   "blocks": [
    {
     "t": "core",
     "text": "From your priorities, pick one goal the whole faculty can see, measure and own. Choose the finding with the most marks at stake and the best evidence, and name a number the 2027 dashboard or report will show."
    },
    {
     "t": "box",
     "label": "Goal frame:",
     "text": "By the 2027 HSC, our students will ___ (skill or content), shown by ___ (measure) moving from ___ (2026 figure) to ___ (target), while we keep ___ (strength)."
    },
    {
     "t": "box",
     "id": "goal",
     "label": "Our 2027 goal:",
     "text": "",
     "ph": "Write the goal"
    },
    {
     "t": "checks",
     "title": "Check the goal",
     "items": [
      {
       "id": "q39",
       "q": "It names one skill, topic or question type, not “improve results”"
      },
      {
       "id": "q40",
       "q": "It has a 2026 starting figure"
      },
      {
       "id": "q41",
       "q": "It has a target and a measure we can read in the 2027 results"
      },
      {
       "id": "q42",
       "q": "It can be influenced by teaching or assessment we control"
      },
      {
       "id": "q43",
       "q": "Every teacher in the faculty can say it in one sentence"
      }
     ]
    }
   ]
  },
  {
   "title": "Actions, evidence and review dates",
   "blocks": [
    {
     "t": "core",
     "text": "Choose two or three actions that serve the goal. Give each an owner, the evidence that shows it happened, and a review date."
    },
    {
     "t": "table",
     "id": "actions",
     "head": [
      "Action",
      "Owner",
      "Evidence it happened",
      "Review date"
     ],
     "rows": 3,
     "widths": [
      40,
      16,
      28,
      16
     ]
    },
    {
     "t": "ticks",
     "text": "Suggested checkpoints (tick the ones you will use; change to suit the school calendar):",
     "items": [
      {
       "id": "q44",
       "q": "**Term 1, early:** share the goal with all teachers; update programs and assessment tasks"
      },
      {
       "id": "q45",
       "q": "**Term 1, end:** first review of actions; check one piece of student work for the targeted skill"
      },
      {
       "id": "q46",
       "q": "**Term 2, end:** compare trial or assessment results on the targeted skill with 2026"
      },
      {
       "id": "q47",
       "q": "**Term 3, end:** decide what to revise before the HSC; record a prediction for the 2027 results"
      },
      {
       "id": "q48",
       "q": "**December 2027:** compare the measure with the target; count how many of this year’s predictions held"
      }
     ]
    }
   ]
  }
 ]
};
