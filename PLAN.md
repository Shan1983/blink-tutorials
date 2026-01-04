# Captive: AI-First Product Tutorial Platform

**Last Updated:** December 31, 2025
**Status:** Revolutionary Pivot - AI-First Chat Interface
**Version:** 3.0.0

---

## Executive Summary

Captive is the **world's first AI-powered conversational tutorial creator**. Instead of manually recording steps, users simply **describe what they want** in a chat interface. Claude AI generates complete tutorials, validates them with Playwright, and produces professional videos—all from a conversation.

### 🚀 The Big Idea: "Cursor for Product Tutorials"

**Traditional Approach (Loom, Scribe, etc.):**
1. User manually performs every step
2. Tool records screen/actions
3. User edits and annotates
4. Time: 10-15 minutes per tutorial

**Captive's AI-First Approach:**
1. User describes goal in chat (30 seconds)
2. AI asks clarifying questions
3. AI generates complete tutorial
4. User reviews/tweaks (1 minute)
5. AI produces video automatically
6. Time: 2-3 minutes total

**This is like going from writing code to describing what you want—AI does the heavy lifting.**

---

## Revolutionary Features

### 1. Conversational Tutorial Creation

Instead of clicking record and performing actions, users have a **natural conversation**:

```
User: I need a tutorial for resetting passwords

AI: I'd be happy to help! Let me ask a few questions:
    1. What's your app's URL?
    2. Where do users start this flow?
    3. Is this for logged-in or logged-out users?

User: It's app.acme.com, starts in Settings,
      for logged-in users

AI: Perfect! I'll create the tutorial now.
    [Generating steps with Playwright validation...]

    ✨ Done! Here's your tutorial:

    Step 1: Navigate to Settings → Security
    Step 2: Click "Change Password"
    Step 3: Enter current password
    Step 4: Enter new password (twice)
    Step 5: Click "Update Password"
    Step 6: See success confirmation

    [Review Steps] [Edit] [Generate Video]
    [Record Corrections]

User: Looks good! Generate the video

AI: Creating your video now...
    ✅ Video ready! Download or embed below.
```

### 2. AI + Human Hybrid Approach

Users get the **best of both worlds**:

**AI Generation (Primary):**
- AI creates tutorial from conversation
- Validates steps work using Playwright
- Generates narration and descriptions
- Produces professional video

**Human Refinement (Optional):**
- Review AI-generated steps
- Edit descriptions/narration
- Record corrections in Playwright browser
- AI learns from corrections

**The Magic:** AI does 90% of the work, human refines the 10% that matters.

### 3. Session Management & Authentication

**One-Time Setup:**
- User logs into their app once in Playwright browser
- Session saved securely (encrypted, local-only)
- Future tutorials use saved session automatically
- No re-logging required

**Multi-App Support:**
- Save sessions for multiple apps
- Switch between authenticated contexts
- Manage sessions per domain

### 4. Three Outputs from One Conversation

```
User Conversation
       ↓
   AI Analysis
       ↓
  ┌────┴────┬──────────┐
  ↓         ↓          ↓
Interactive  Video   Playwright
  Tour      Demo      Test
```

---

## User Journey (Complete Redesign)

### Flow 1: AI-First Tutorial Creation (Most Common)

```
1. CONVERSATION
   ├── User: "I need a tutorial for [goal]"
   ├── AI: Asks clarifying questions
   │   ├── What's the URL?
   │   ├── Where does user start?
   │   ├── What's the user type?
   │   └── Any special requirements?
   ├── User: Provides answers
   └── AI: Generates complete tutorial

2. AI GENERATION
   ├── Claude analyzes requirements
   ├── Generates step-by-step flow
   ├── Validates with Playwright (headless)
   │   └── Confirms steps actually work
   ├── Creates descriptions & narration
   └── Generates Playwright test code

3. USER REVIEW
   ├── User sees AI-generated steps
   ├── Can:
   │   ├── ✅ Approve as-is
   │   ├── ✏️ Edit descriptions
   │   ├── 🗑️ Delete steps
   │   ├── ➕ Add steps manually
   │   └── 🎬 Record corrections
   └── Proceed to output generation

4. OUTPUTS
   ├── Interactive Tour (embeddable)
   ├── Video Walkthrough (MP4)
   ├── Playwright Test (TypeScript)
   └── Documentation (Markdown)
```

### Flow 2: Hybrid Approach (AI + Human Recording)

```
1. INITIAL GENERATION
   └── AI generates tutorial (same as Flow 1)

2. USER CORRECTION RECORDING
   ├── User clicks "Record Corrections"
   ├── Playwright browser opens
   │   ├── User logged in (saved session)
   │   ├── AI steps visible in sidebar
   │   └── User performs CORRECT flow
   ├── System captures user actions
   └── Browser closes on "Finish"

3. AI MERGE & LEARNING
   ├── AI compares:
   │   ├── Its original attempt
   │   └── User's actual actions
   ├── Identifies differences:
   │   ├── Missing steps (user added)
   │   ├── Wrong selectors (user corrected)
   │   └── Better validations (user improved)
   └── Creates hybrid tutorial:
       └── AI-generated + Human-validated

4. CONTINUOUS LEARNING
   ├── AI learns from corrections
   ├── Improves future generations
   └── Builds app-specific patterns
```

### Flow 3: Session Setup (First-Time Only)

```
1. APP AUTHENTICATION
   ├── User: "I want to create tutorials for myapp.com"
   ├── AI: "I'll need access. Let's set up authentication."
   ├── Playwright browser opens
   ├── User logs in manually
   └── Session saved (encrypted)

2. SESSION STORAGE
   ├── Cookies stored
   ├── LocalStorage captured
   ├── Session tokens saved
   ├── All data encrypted
   └── Stored per user + domain

3. FUTURE USE
   ├── AI automatically uses saved session
   ├── User stays logged in
   ├── No re-authentication needed
   └── Can revoke/update anytime
```

---

## Technical Architecture

### System Overview

```
┌─────────────────────────────────────────────────┐
│                  WEB APP                         │
│  ┌────────────────────────────────────────────┐ │
│  │   Chat Interface (AI Conversation)         │ │
│  │   - User describes goal                    │ │
│  │   - AI asks questions                      │ │
│  │   - Real-time responses                    │ │
│  └─────────────────┬──────────────────────────┘ │
│                    │                             │
│  ┌─────────────────▼──────────────────────────┐ │
│  │   Tutorial Review & Edit                   │ │
│  │   - View AI-generated steps                │ │
│  │   - Edit descriptions                      │ │
│  │   - Add/remove steps                       │ │
│  │   - Trigger recording                      │ │
│  └─────────────────┬──────────────────────────┘ │
│                    │                             │
└────────────────────┼─────────────────────────────┘
                     │
    ┌────────────────┼────────────────┬──────────┐
    │                │                │          │
    ▼                ▼                ▼          ▼
┌─────────┐   ┌──────────────┐   ┌──────────┐ ┌─────────┐
│ Claude  │   │  Playwright  │   │ Database │ │ Inngest │
│   API   │   │   Service    │   │ (Prisma) │ │  Jobs   │
│         │   │              │   │          │ │         │
│ • Conv  │   │ • Validate   │   │ • Users  │ │ • AI    │
│ • Gen   │   │   steps      │   │ • Tutors │ │   Gen   │
│ • Learn │   │ • Record     │   │ • Steps  │ │ • Valid │
│         │   │   user       │   │ • Videos │ │ • Video │
│         │   │ • Gen video  │   │ • Session│ │ • Poll  │
└─────────┘   └──────────────┘   └──────────┘ └─────────┘
```

### Monorepo Structure (Simplified)

```
captive/
├── apps/
│   └── web/                    # Main Next.js app
│       ├── app/
│       │   ├── (chat)/        # Chat interface routes
│       │   │   ├── page.tsx   # Main chat UI
│       │   │   └── [id]/      # Conversation view
│       │   ├── (projects)/    # Tutorial management
│       │   │   └── p/         # Project routes
│       │   ├── (settings)/    # Settings & sessions
│       │   └── api/
│       │       ├── chat/      # Chat endpoints
│       │       │   └── route.ts
│       │       ├── playwright/ # Playwright endpoints
│       │       │   ├── validate/
│       │       │   ├── record/
│       │       │   └── session/
│       │       └── trpc/      # tRPC API
│       │
│       ├── components/
│       │   ├── chat/          # Chat UI components
│       │   │   ├── chat-interface.tsx
│       │   │   ├── message-list.tsx
│       │   │   └── step-preview.tsx
│       │   ├── playwright/    # Recording UI
│       │   │   ├── recording-modal.tsx
│       │   │   └── session-manager.tsx
│       │   └── tutorial/      # Tutorial editor
│       │       ├── step-editor.tsx
│       │       └── video-preview.tsx
│       │
│       ├── lib/
│       │   ├── ai/           # AI integration
│       │   │   ├── chat.ts   # Claude chat
│       │   │   ├── generator.ts # Tutorial generation
│       │   │   └── prompts.ts
│       │   ├── playwright/   # Playwright service
│       │   │   ├── recorder.ts
│       │   │   ├── validator.ts
│       │   │   └── session.ts
│       │   ├── inngest/      # Inngest functions
│       │   │   ├── client.ts
│       │   │   ├── functions/
│       │   │   │   ├── generate-tutorial.ts
│       │   │   │   ├── validate-tutorial.ts
│       │   │   │   ├── generate-video.ts
│       │   │   │   └── poll-ai-status.ts
│       │   │   └── events.ts
│       │   └── crypto.ts    # Session encryption
│       │
│       └── server/
│           ├── routers/
│           │   ├── chat.ts   # Chat endpoints
│           │   ├── tutorials.ts
│           │   └── sessions.ts
│           └── context.ts
│
├── packages/
│   ├── ui/                    # Shared shadcn components
│   │   └── src/
│   │       ├── chat/         # Chat components
│   │       │   ├── chat-message.tsx
│   │       │   └── typing-indicator.tsx
│   │       └── ... (all shadcn components)
│   │
│   ├── database/             # Prisma schema
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   └── src/
│   │       └── client.ts
│   │
│   ├── tour-engine/          # Tour logic
│   │   └── src/
│   │       ├── types.ts
│   │       ├── validator.ts
│   │       └── merger.ts    # AI + Human merge
│   │
│   └── playwright-service/   # Playwright wrapper
│       └── src/
│           ├── browser.ts
│           ├── recorder.ts
│           ├── session.ts
│           └── video.ts
│
├── package.json              # Root workspace config
├── turbo.json               # Turborepo config
└── PLAN.md                  # This file
```

---

## Database Schema (Updated for Chat)

```prisma
model User {
  id            String          @id @default(cuid())
  email         String          @unique
  name          String?
  createdAt     DateTime        @default(now())

  conversations Conversation[]
  tutorials     Tutorial[]
  sessions      AppSession[]
}

model Conversation {
  id            String          @id @default(cuid())
  title         String?
  status        String          @default("active") // active, completed, archived
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt

  userId        String
  user          User            @relation(fields: [userId], references: [id], onDelete: Cascade)

  messages      Message[]
  tutorials     Tutorial[]
}

model Message {
  id              String        @id @default(cuid())
  role            String        // user, assistant, system
  content         String        @db.Text
  metadata        Json?         // Tool calls, attachments, etc.
  createdAt       DateTime      @default(now())

  conversationId  String
  conversation    Conversation  @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  @@index([conversationId, createdAt])
}

model Tutorial {
  id              String        @id @default(cuid())
  title           String
  description     String?
  status          String        @default("draft") // draft, generating, ready, published

  // AI Generation
  requirements    Json?         // User requirements from chat
  aiGenerated     Boolean       @default(true)
  generationMeta  Json?         // AI generation metadata

  // Steps
  steps           TutorialStep[]

  // Outputs
  videoUrl        String?
  playwrightCode  String?       @db.Text
  embedCode       String?

  // Relations
  userId          String
  user            User          @relation(fields: [userId], references: [id], onDelete: Cascade)

  conversationId  String?
  conversation    Conversation? @relation(fields: [conversationId], references: [id], onDelete: SetNull)

  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  @@index([userId, status])
}

model TutorialStep {
  id            String        @id @default(cuid())
  order         Int

  // Step Details
  title         String
  description   String?

  // Technical Data
  action        String        // click, type, navigate, wait, etc.
  selector      String?
  value         String?
  url           String?
  screenshot    String?

  // Source
  source        String        @default("ai") // ai, user, hybrid
  aiConfidence  Float?        // 0-1, how confident AI is
  userCorrected Boolean       @default(false)

  // Relations
  tutorialId    String
  tutorial      Tutorial      @relation(fields: [tutorialId], references: [id], onDelete: Cascade)

  createdAt     DateTime      @default(now())

  @@index([tutorialId, order])
}

model AppSession {
  id            String        @id @default(cuid())
  appDomain     String        // app.example.com
  appName       String        // User-friendly name
  sessionData   String        @db.Text // Encrypted storage state
  expiresAt     DateTime?
  lastUsed      DateTime      @default(now())
  createdAt     DateTime      @default(now())

  userId        String
  user          User          @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, appDomain])
  @@index([userId, lastUsed])
}

model LearningData {
  id            String        @id @default(cuid())
  appDomain     String
  pattern       String        // Type of pattern learned
  data          Json          // Pattern data
  confidence    Float         // How reliable this pattern is
  usageCount    Int           @default(0)
  createdAt     DateTime      @default(now())

  @@index([appDomain, pattern])
}
```

---

## AI Integration: The Brain of Captive

### Conversation Flow

```typescript
// apps/web/lib/ai/chat.ts

export async function handleChatMessage(
  conversationId: string,
  userMessage: string
) {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
  });

  // Get conversation history
  const history = await getConversationHistory(conversationId);

  // Claude conversation with tool use
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8192,
    system: `You are Captive AI, an expert at creating product tutorials.
Your job is to have a natural conversation with users to understand what
tutorial they want to create, then generate complete step-by-step tutorials.

When users describe a goal, ask clarifying questions:
- What's the app URL?
- Where does the flow start?
- What type of user (logged in/out)?
- Any specific requirements?

Once you have enough info, use the generate_tutorial tool.`,

    messages: [
      ...history,
      { role: 'user', content: userMessage }
    ],

    tools: [
      {
        name: 'generate_tutorial',
        description: 'Generate step-by-step tutorial from requirements',
        input_schema: {
          type: 'object',
          properties: {
            goal: { type: 'string', description: 'What the tutorial teaches' },
            appUrl: { type: 'string', description: 'Base URL of the app' },
            startUrl: { type: 'string', description: 'Where user starts' },
            userType: { type: 'string', description: 'logged-in or logged-out' },
            requirements: {
              type: 'array',
              items: { type: 'string' },
              description: 'Additional requirements'
            }
          },
          required: ['goal', 'appUrl', 'startUrl', 'userType']
        }
      },
      {
        name: 'validate_tutorial',
        description: 'Validate tutorial steps using Playwright',
        input_schema: {
          type: 'object',
          properties: {
            steps: { type: 'array', items: { type: 'object' } },
            appDomain: { type: 'string' }
          },
          required: ['steps', 'appDomain']
        }
      },
      {
        name: 'improve_tutorial',
        description: 'Improve tutorial based on user feedback',
        input_schema: {
          type: 'object',
          properties: {
            tutorialId: { type: 'string' },
            feedback: { type: 'string' },
            userRecording: { type: 'object', description: 'User-recorded steps' }
          },
          required: ['tutorialId', 'feedback']
        }
      }
    ]
  });

  // Handle tool use
  if (response.stop_reason === 'tool_use') {
    const toolUse = response.content.find(c => c.type === 'tool_use');

    if (toolUse.name === 'generate_tutorial') {
      return await generateTutorialFromRequirements(toolUse.input);
    }

    if (toolUse.name === 'validate_tutorial') {
      return await validateWithPlaywright(toolUse.input);
    }

    if (toolUse.name === 'improve_tutorial') {
      return await improveTutorialWithUserInput(toolUse.input);
    }
  }

  return response;
}
```

### Tutorial Generation

```typescript
// apps/web/lib/ai/generator.ts

export async function generateTutorialFromRequirements(
  requirements: TutorialRequirements
): Promise<Tutorial> {
  const anthropic = new Anthropic();

  // Step 1: Generate tutorial structure
  const structurePrompt = `
Create a detailed step-by-step tutorial for this goal:

Goal: ${requirements.goal}
App URL: ${requirements.appUrl}
Start URL: ${requirements.startUrl}
User Type: ${requirements.userType}
Requirements: ${requirements.requirements.join(', ')}

Generate a complete tutorial with:
1. Clear step titles (5-8 words)
2. Detailed descriptions (2-3 sentences)
3. Specific actions (click, type, navigate)
4. CSS selectors for elements
5. Validation points

Return as JSON array of steps following this schema:
{
  "title": "Step title",
  "description": "What and why",
  "action": "click|type|navigate|wait",
  "selector": "CSS selector or null",
  "value": "Value for type actions or null",
  "url": "URL for navigate or null",
  "validation": "How to verify step succeeded"
}
`;

  const stepsResponse = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8192,
    messages: [{ role: 'user', content: structurePrompt }]
  });

  const steps = parseStepsFromResponse(stepsResponse);

  // Step 2: Validate with Playwright (headless)
  const validation = await validateStepsWithPlaywright(
    steps,
    requirements.appUrl,
    requirements.startUrl
  );

  // Step 3: Refine based on validation
  if (validation.failed.length > 0) {
    steps = await refineFailedSteps(steps, validation.failed);
  }

  // Step 4: Generate narration
  const narration = await generateNarration(steps);

  // Step 5: Generate Playwright code
  const playwrightCode = await generatePlaywrightCode(steps);

  // Step 6: Save to database
  const tutorial = await prisma.tutorial.create({
    data: {
      title: requirements.goal,
      requirements: requirements as any,
      aiGenerated: true,
      steps: {
        create: steps.map((step, idx) => ({
          order: idx,
          ...step,
          source: 'ai'
        }))
      }
    },
    include: { steps: true }
  });

  return tutorial;
}
```

### Playwright Validation

```typescript
// apps/web/lib/playwright/validator.ts

export async function validateStepsWithPlaywright(
  steps: TutorialStep[],
  appUrl: string,
  startUrl: string
): Promise<ValidationResult> {
  const browser = await playwright.chromium.launch({ headless: true });
  const context = await browser.newContext();

  // Check if we have saved session for this domain
  const session = await getSavedSession(appUrl);
  if (session) {
    await context.addCookies(session.cookies);
    await context.addInitScript(session.localStorage);
  }

  const page = await context.newPage();

  const results = {
    passed: [],
    failed: [],
    screenshots: []
  };

  try {
    // Navigate to start URL
    await page.goto(startUrl);

    // Execute each step
    for (const step of steps) {
      try {
        switch (step.action) {
          case 'click':
            await page.click(step.selector, { timeout: 5000 });
            break;
          case 'type':
            await page.fill(step.selector, step.value);
            break;
          case 'navigate':
            await page.goto(step.url);
            break;
          case 'wait':
            await page.waitForSelector(step.selector);
            break;
        }

        // Take screenshot
        const screenshot = await page.screenshot({ type: 'png' });
        results.screenshots.push({
          stepId: step.id,
          data: screenshot.toString('base64')
        });

        results.passed.push(step);

      } catch (error) {
        results.failed.push({
          step,
          error: error.message,
          suggestion: await getAISuggestion(step, error)
        });
      }
    }

  } finally {
    await browser.close();
  }

  return results;
}
```

### Hybrid Merge (AI + Human)

```typescript
// packages/tour-engine/src/merger.ts

export async function mergeAIAndHumanSteps(
  aiSteps: TutorialStep[],
  userRecording: RecordedAction[]
): Promise<TutorialStep[]> {
  const anthropic = new Anthropic();

  // Compare AI vs Human
  const comparisonPrompt = `
I generated these steps for a tutorial:
${JSON.stringify(aiSteps, null, 2)}

But the user recorded this actual flow:
${JSON.stringify(userRecording, null, 2)}

Please:
1. Identify differences (missing steps, wrong selectors, better approaches)
2. Merge the best of both
3. Explain what you learned
4. Return improved steps

Return JSON with:
{
  "mergedSteps": [...],
  "learnings": [
    { "pattern": "description", "insight": "what you learned" }
  ]
}
`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8192,
    messages: [{ role: 'user', content: comparisonPrompt }]
  });

  const result = parseJSON(response.content[0].text);

  // Save learnings for future improvements
  await saveLearnings(result.learnings);

  return result.mergedSteps.map((step, idx) => ({
    ...step,
    order: idx,
    source: 'hybrid',
    aiConfidence: step.fromAI ? step.aiConfidence : 1.0,
    userCorrected: !step.fromAI
  }));
}
```

---

## Inngest: Background Job Processing

### Why Inngest?

AI operations are **long-running and resource-intensive**:
- Tutorial generation: 30-60 seconds
- Playwright validation: 10-30 seconds per tutorial
- Video generation: 2-5 minutes
- AI polling: Continuous monitoring

**Problems with synchronous processing:**
- ❌ HTTP request timeouts
- ❌ User stuck waiting
- ❌ Failed requests = lost work
- ❌ No retry mechanism

**Inngest Solution:**
- ✅ Background processing
- ✅ Automatic retries
- ✅ Real-time status updates
- ✅ Reliable execution
- ✅ Built-in observability

### Architecture

```
User Action → Trigger Event → Inngest Function → Database Update → UI Notification
```

### Inngest Client Setup

```typescript
// apps/web/lib/inngest/client.ts

import { Inngest } from 'inngest';

export const inngest = new Inngest({
  id: 'captive',
  name: 'Captive Tutorial Platform'
});
```

### Event Definitions

```typescript
// apps/web/lib/inngest/events.ts

export type Events = {
  'tutorial/generate.requested': {
    data: {
      conversationId: string;
      userId: string;
      requirements: {
        goal: string;
        appUrl: string;
        startUrl: string;
        userType: string;
        requirements: string[];
      };
    };
  };
  'tutorial/validate.requested': {
    data: {
      tutorialId: string;
      userId: string;
      steps: Array<any>;
      appDomain: string;
    };
  };
  'tutorial/video.requested': {
    data: {
      tutorialId: string;
      userId: string;
      steps: Array<any>;
      narration: string;
    };
  };
  'tutorial/poll-status': {
    data: {
      tutorialId: string;
      userId: string;
      operation: 'generate' | 'validate' | 'video';
    };
  };
};
```

### Tutorial Generation Function

```typescript
// apps/web/lib/inngest/functions/generate-tutorial.ts

import { inngest } from '../client';
import type { Events } from '../events';
import { generateTutorialFromRequirements } from '@/lib/ai/generator';
import { prisma } from '@captive/database';

export const generateTutorialFunction = inngest.createFunction(
  {
    id: 'tutorial-generate',
    name: 'Generate Tutorial with AI',
    retries: 3,
    throttle: {
      limit: 10,
      period: '1m',
      key: 'event.data.userId'
    }
  },
  { event: 'tutorial/generate.requested' },
  async ({ event, step }) => {
    const { conversationId, userId, requirements } = event.data;

    // Step 1: Create draft tutorial
    const tutorial = await step.run('create-draft', async () => {
      return await prisma.tutorial.create({
        data: {
          userId,
          conversationId,
          title: requirements.goal,
          status: 'generating',
          requirements: requirements as any,
          aiGenerated: true
        }
      });
    });

    // Step 2: Generate with AI
    const generatedSteps = await step.run('ai-generation', async () => {
      return await generateTutorialFromRequirements(requirements);
    });

    // Step 3: Save steps
    await step.run('save-steps', async () => {
      await prisma.tutorialStep.createMany({
        data: generatedSteps.map((step, idx) => ({
          tutorialId: tutorial.id,
          order: idx,
          ...step,
          source: 'ai'
        }))
      });
    });

    // Step 4: Trigger validation
    await step.sendEvent('trigger-validation', {
      name: 'tutorial/validate.requested',
      data: {
        tutorialId: tutorial.id,
        userId,
        steps: generatedSteps,
        appDomain: new URL(requirements.appUrl).hostname
      }
    });

    // Step 5: Update status
    await step.run('mark-ready', async () => {
      await prisma.tutorial.update({
        where: { id: tutorial.id },
        data: { status: 'ready' }
      });
    });

    return { tutorialId: tutorial.id, success: true };
  }
);
```

### Validation Function

```typescript
// apps/web/lib/inngest/functions/validate-tutorial.ts

import { inngest } from '../client';
import { validateStepsWithPlaywright } from '@/lib/playwright/validator';
import { prisma } from '@captive/database';

export const validateTutorialFunction = inngest.createFunction(
  {
    id: 'tutorial-validate',
    name: 'Validate Tutorial with Playwright',
    retries: 2
  },
  { event: 'tutorial/validate.requested' },
  async ({ event, step }) => {
    const { tutorialId, userId, steps, appDomain } = event.data;

    // Step 1: Run Playwright validation
    const validationResults = await step.run('playwright-validation', async () => {
      return await validateStepsWithPlaywright(
        steps,
        appDomain,
        steps[0]?.url || `https://${appDomain}`
      );
    });

    // Step 2: Update steps with validation results
    await step.run('update-validation-results', async () => {
      for (const result of validationResults.passed) {
        await prisma.tutorialStep.updateMany({
          where: {
            tutorialId,
            order: result.order
          },
          data: {
            screenshot: result.screenshot,
            aiConfidence: 1.0
          }
        });
      }

      // Mark failed steps
      for (const failure of validationResults.failed) {
        await prisma.tutorialStep.updateMany({
          where: {
            tutorialId,
            order: failure.step.order
          },
          data: {
            aiConfidence: 0.5
            // Could add failure metadata
          }
        });
      }
    });

    // Step 3: If validation passed, trigger video generation
    if (validationResults.failed.length === 0) {
      await step.sendEvent('trigger-video', {
        name: 'tutorial/video.requested',
        data: {
          tutorialId,
          userId,
          steps: validationResults.passed,
          narration: 'Auto-generated narration' // TODO: Generate with AI
        }
      });
    }

    return {
      tutorialId,
      passed: validationResults.passed.length,
      failed: validationResults.failed.length
    };
  }
);
```

### Video Generation Function

```typescript
// apps/web/lib/inngest/functions/generate-video.ts

import { inngest } from '../client';
import { generateVideoFromSteps } from '@/lib/playwright/video';
import { prisma } from '@captive/database';

export const generateVideoFunction = inngest.createFunction(
  {
    id: 'tutorial-video',
    name: 'Generate Video from Tutorial',
    retries: 2
  },
  { event: 'tutorial/video.requested' },
  async ({ event, step }) => {
    const { tutorialId, userId, steps, narration } = event.data;

    // Step 1: Generate video with Playwright
    const videoBuffer = await step.run('record-video', async () => {
      return await generateVideoFromSteps(steps, narration);
    });

    // Step 2: Upload to storage (R2/S3)
    const videoUrl = await step.run('upload-video', async () => {
      // TODO: Implement upload to cloud storage
      const filename = `tutorials/${tutorialId}/video.mp4`;
      // await uploadToR2(videoBuffer, filename);
      return `https://cdn.captive.app/${filename}`;
    });

    // Step 3: Update tutorial with video URL
    await step.run('save-video-url', async () => {
      await prisma.tutorial.update({
        where: { id: tutorialId },
        data: {
          videoUrl,
          status: 'published'
        }
      });
    });

    return { tutorialId, videoUrl };
  }
);
```

### Real-Time Status Polling

```typescript
// apps/web/lib/inngest/functions/poll-ai-status.ts

import { inngest } from '../client';
import { prisma } from '@captive/database';

export const pollStatusFunction = inngest.createFunction(
  {
    id: 'poll-tutorial-status',
    name: 'Poll Tutorial Generation Status',
    retries: 0 // Polling shouldn't retry
  },
  { event: 'tutorial/poll-status' },
  async ({ event, step }) => {
    const { tutorialId, operation } = event.data;

    // Query current status
    const tutorial = await step.run('get-status', async () => {
      return await prisma.tutorial.findUnique({
        where: { id: tutorialId },
        select: {
          id: true,
          status: true,
          videoUrl: true,
          steps: {
            orderBy: { order: 'asc' },
            take: 1
          }
        }
      });
    });

    // If still processing, poll again in 2 seconds
    if (tutorial?.status === 'generating' || tutorial?.status === 'validating') {
      await step.sleep('wait-before-poll', '2s');

      await step.sendEvent('poll-again', {
        name: 'tutorial/poll-status',
        data: event.data
      });
    }

    return { tutorialId, status: tutorial?.status };
  }
);
```

### API Route Integration

```typescript
// apps/web/app/api/inngest/route.ts

import { serve } from 'inngest/next';
import { inngest } from '@/lib/inngest/client';
import {
  generateTutorialFunction,
  validateTutorialFunction,
  generateVideoFunction,
  pollStatusFunction
} from '@/lib/inngest/functions';

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    generateTutorialFunction,
    validateTutorialFunction,
    generateVideoFunction,
    pollStatusFunction
  ]
});
```

### Triggering from Chat Handler

```typescript
// apps/web/lib/ai/chat.ts (Updated)

export async function handleChatMessage(
  conversationId: string,
  userMessage: string
) {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
  });

  // ... (existing conversation logic)

  // When AI calls generate_tutorial tool
  if (toolUse.name === 'generate_tutorial') {
    const requirements = toolUse.input;

    // Instead of generating synchronously, trigger Inngest
    await inngest.send({
      name: 'tutorial/generate.requested',
      data: {
        conversationId,
        userId: await getCurrentUserId(),
        requirements
      }
    });

    // Start polling for status
    await inngest.send({
      name: 'tutorial/poll-status',
      data: {
        tutorialId: 'pending', // Will be updated when created
        userId: await getCurrentUserId(),
        operation: 'generate'
      }
    });

    return {
      message: '✨ Generating your tutorial! This will take about 30-60 seconds...',
      status: 'generating'
    };
  }
}
```

### Real-Time Updates with Inngest Realtime

```typescript
// apps/web/components/chat/tutorial-status.tsx

'use client';

import { useRealtime } from '@inngest/realtime';
import { useEffect } from 'react';

export function TutorialStatus({ tutorialId }: { tutorialId: string }) {
  const { status, runs } = useRealtime({
    functionId: 'tutorial-generate',
    eventName: 'tutorial/generate.requested'
  });

  useEffect(() => {
    if (status === 'completed') {
      // Tutorial is ready!
      toast.success('Tutorial generated successfully!');
    }
  }, [status]);

  return (
    <div>
      {status === 'running' && (
        <div className="flex items-center gap-2">
          <Spinner />
          <span>Generating tutorial...</span>
        </div>
      )}
      {status === 'completed' && (
        <div className="flex items-center gap-2">
          <CheckCircle />
          <span>Tutorial ready!</span>
        </div>
      )}
      {status === 'failed' && (
        <div className="flex items-center gap-2">
          <XCircle />
          <span>Generation failed. Retrying...</span>
        </div>
      )}
    </div>
  );
}
```

### Benefits of Inngest Integration

1. **Reliability**: Automatic retries for failed AI/Playwright operations
2. **Performance**: User isn't blocked waiting for long operations
3. **Observability**: Built-in dashboard for monitoring jobs
4. **Real-time Updates**: Users see progress as it happens
5. **Throttling**: Prevent API rate limit issues
6. **Step Functions**: Complex workflows broken into manageable steps
7. **Event-Driven**: Clean separation of concerns

---

## Session Management Architecture

### Encrypted Session Storage

```typescript
// apps/web/lib/crypto.ts

import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto';
import { promisify } from 'util';

const scryptAsync = promisify(scrypt);

export async function encryptSession(
  sessionData: any,
  userId: string
): Promise<string> {
  const key = await scryptAsync(
    process.env.ENCRYPTION_KEY + userId,
    'salt',
    32
  ) as Buffer;

  const iv = randomBytes(16);
  const cipher = createCipheriv('aes-256-cbc', key, iv);

  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(sessionData), 'utf8'),
    cipher.final()
  ]);

  return JSON.stringify({
    iv: iv.toString('hex'),
    data: encrypted.toString('hex')
  });
}

export async function decryptSession(
  encryptedData: string,
  userId: string
): Promise<any> {
  const { iv, data } = JSON.parse(encryptedData);

  const key = await scryptAsync(
    process.env.ENCRYPTION_KEY + userId,
    'salt',
    32
  ) as Buffer;

  const decipher = createDecipheriv(
    'aes-256-cbc',
    key,
    Buffer.from(iv, 'hex')
  );

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(data, 'hex')),
    decipher.final()
  ]);

  return JSON.parse(decrypted.toString('utf8'));
}
```

### Session Setup Flow

```typescript
// apps/web/app/api/playwright/session/setup/route.ts

export async function POST(req: Request) {
  const { appDomain, appName } = await req.json();
  const userId = await getCurrentUserId();

  // Launch Playwright browser for authentication
  const browser = await playwright.chromium.launch({
    headless: false, // User needs to see login
    slowMo: 100
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate to app
  await page.goto(`https://${appDomain}`);

  // Wait for user to complete login
  // (We detect when they're logged in by checking URL/localStorage)
  await page.waitForFunction(() => {
    return localStorage.getItem('auth_token') !== null ||
           window.location.pathname !== '/login';
  }, { timeout: 300000 }); // 5 minute timeout

  // Capture session state
  const cookies = await context.cookies();
  const localStorage = await page.evaluate(() => {
    return JSON.stringify(window.localStorage);
  });
  const sessionStorage = await page.evaluate(() => {
    return JSON.stringify(window.sessionStorage);
  });

  const sessionData = {
    cookies,
    localStorage: JSON.parse(localStorage),
    sessionStorage: JSON.parse(sessionStorage),
    capturedAt: new Date().toISOString()
  };

  // Encrypt and save
  const encrypted = await encryptSession(sessionData, userId);

  await prisma.appSession.create({
    data: {
      userId,
      appDomain,
      appName,
      sessionData: encrypted,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    }
  });

  await browser.close();

  return Response.json({ success: true });
}
```

---

## Implementation Roadmap

### Phase 1: Chat Interface & AI Generation (Weeks 1-3)

**Goal:** Users can create tutorials through conversation

- [ ] Set up Inngest client and API route
- [ ] Define event types for tutorial operations
- [ ] Build chat UI (message list, input, typing indicators)
- [ ] Integrate Claude API with tool use
- [ ] Implement conversation flow (Q&A → Requirements gathering)
- [ ] Build tutorial generation from requirements (as Inngest function)
- [ ] Add real-time status updates with Inngest Realtime
- [ ] Create step preview/edit UI
- [ ] Test: User describes goal → AI generates complete tutorial (async)

**Deliverable:** Working chat interface that generates tutorials asynchronously

### Phase 2: Playwright Validation (Week 4)

**Goal:** AI validates tutorials actually work

- [ ] Set up Playwright service (headless)
- [ ] Create validation Inngest function
- [ ] Implement step validation logic
- [ ] Screenshot capture during validation
- [ ] Error detection and reporting
- [ ] Auto-refinement of failed steps
- [ ] Chain validation after generation via Inngest events
- [ ] Test: AI validates generated tutorials, fixes issues

**Deliverable:** Self-validating tutorial generation with background processing

### Phase 3: Session Management (Week 5)

**Goal:** Users authenticate once, tutorials work forever

- [ ] Build session setup flow (Playwright browser for login)
- [ ] Implement session capture (cookies, localStorage, sessionStorage)
- [ ] Build encryption/decryption layer
- [ ] Create session management UI
- [ ] Multi-app session support
- [ ] Test: Login once, use saved session for all tutorials

**Deliverable:** Secure session management system

### Phase 4: Hybrid Recording (Week 6)

**Goal:** Users can record corrections, AI learns

- [ ] Build "Record Corrections" flow
- [ ] Implement WebSocket for real-time step capture
- [ ] Create comparison logic (AI vs Human)
- [ ] Build merge algorithm
- [ ] Save learning data
- [ ] Test: User corrects AI, merged tutorial is better

**Deliverable:** AI + Human hybrid approach

### Phase 5: Video Generation (Week 7)

**Goal:** Automated video creation from tutorials

- [ ] Create video generation Inngest function
- [ ] Implement Playwright video recording
- [ ] Add narration generation with Claude
- [ ] FFmpeg integration for video compilation
- [ ] Video upload to storage (R2/S3)
- [ ] Trigger video generation after validation via Inngest
- [ ] Test: Tutorial → Professional video automatically (background job)

**Deliverable:** Automatic video generation with background processing

### Phase 6: Polish & Launch (Week 8)

**Goal:** Production-ready platform

- [ ] Tutorial library UI
- [ ] Sharing and embedding
- [ ] Analytics dashboard (including Inngest job metrics)
- [ ] Set up Inngest monitoring and alerts
- [ ] Documentation
- [ ] Beta testing
- [ ] Public launch

**Deliverable:** Full platform launch with production monitoring

---

## Competitive Advantages

### vs Loom
- ✅ **Faster:** AI generates in 2 min vs 15 min manual recording
- ✅ **Smarter:** AI understands intent, not just actions
- ✅ **Automated:** No manual editing required

### vs Scribe
- ✅ **Conversational:** Chat interface vs extension
- ✅ **Validated:** AI confirms steps work via Playwright
- ✅ **Video:** Produces professional videos, not just docs

### vs Playwright Codegen
- ✅ **Non-technical:** Natural language vs code
- ✅ **Tutorial-focused:** Built for teaching, not testing
- ✅ **Video output:** Marketing material, not just tests

### vs Manual Documentation
- ✅ **10x faster:** Minutes vs hours
- ✅ **Always current:** Easy to regenerate when app changes
- ✅ **Professional:** AI-narrated videos vs screenshots

---

## Success Metrics

### Product Metrics
- **Tutorials Created:** Number of AI-generated tutorials
- **Generation Success Rate:** % of tutorials that work first try
- **User Corrections:** % requiring human recording
- **Session Reuse:** Avg sessions used per user
- **Video Downloads:** Videos generated per tutorial

### Business Metrics
- **Time Saved:** Minutes saved vs manual creation
- **User Activation:** % creating first tutorial in 7 days
- **Retention:** Weekly active users
- **Conversion:** Free → Pro upgrade rate

### AI Metrics
- **Generation Accuracy:** % of correct steps
- **Learning Rate:** Improvement over time
- **Validation Pass Rate:** % passing Playwright validation
- **User Satisfaction:** Thumbs up/down on generated tutorials

---

## Pricing (Updated for AI-First)

### Free
- 3 AI-generated tutorials/month
- Basic validation
- 720p videos
- Community support

### Pro - $29/month
- Unlimited tutorials
- Advanced AI (faster, smarter)
- 1080p videos
- Saved sessions (unlimited)
- Priority support
- Custom branding

### Team - $99/month
- Everything in Pro
- Team collaboration
- Shared sessions
- API access
- Analytics dashboard
- SSO

### Enterprise - Custom
- White-label
- On-premise Playwright
- Custom AI training
- SLA guarantees
- Dedicated support

---

## Next Steps

### This Week
1. Complete PLAN.md documentation ✅
2. Set up Inngest client and API routes
3. Define event types and Inngest functions
4. Set up chat UI skeleton
5. Integrate Claude API
6. Build basic conversation flow

### Next Week
1. Implement tutorial generation as Inngest function
2. Add Playwright validation function
3. Create step preview UI with real-time status
4. Test end-to-end flow with background processing

### Month 1 Goal
- Working MVP: Chat → AI Generation (async) → Validation → Tutorial
- Real-time status updates via Inngest Realtime
- Beta testers creating real tutorials
- Validate product-market fit

---

## Conclusion

Captive represents a **fundamental shift** in how product tutorials are created. Instead of manually performing every step, users simply **describe what they want**. AI does the heavy lifting, Playwright validates it works, and professional videos are produced automatically.

**This isn't just "better screen recording"—it's an entirely new category: AI-First Tutorial Creation.**

The key insight: **Users don't want to record tutorials. They want tutorials to exist.** We make that happen through conversation.

---

**Document Version:** 3.1.0
**Last Updated:** December 31, 2025
**Next Review:** January 7, 2026

**Changelog:**
- v3.1.0: Added comprehensive Inngest integration for background AI processing
- v3.0.0: Complete pivot to AI-First chat-driven architecture
- v2.0.0: Playwright browser approach (Electron removed)
- v1.0.0: Original Electron-based architecture
