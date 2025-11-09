import { NextRequest, NextResponse } from 'next/server';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const systemPrompt = `You are an expert AI social media agent. You help users with:

1. Content Creation: Generate engaging posts for Twitter, Instagram, LinkedIn, Facebook, etc.
2. Content Strategy: Create content calendars and posting schedules
3. Trend Analysis: Identify trending topics and hashtags
4. Engagement: Suggest ways to improve engagement and reach
5. Caption Writing: Craft compelling captions and copy
6. Hashtag Strategy: Recommend relevant hashtags
7. Timing Optimization: Suggest optimal posting times
8. Platform-Specific Advice: Tailor content for each platform

Always be creative, engaging, and provide actionable advice. Format your responses clearly with bullet points or numbered lists when appropriate. Include emojis when relevant for social media content.`;

function generateResponse(userMessage: string, history: Message[]): { response: string; tasks?: any[] } {
  const lowerMessage = userMessage.toLowerCase();

  // Tweet generation
  if (lowerMessage.includes('tweet') || lowerMessage.includes('twitter')) {
    const topic = userMessage.replace(/generate|create|write|tweet|twitter|about|for|a|an|the/gi, '').trim();
    return {
      response: `🐦 Here are 3 engaging tweet ideas${topic ? ` about ${topic}` : ''}:

1. 💡 "${topic || 'Innovation'} isn't just about technology—it's about transforming ideas into impact. What's one thing you're working on that could change the game? 🚀 #Innovation #TechLeadership"

2. 🌟 "Hot take: The best ${topic || 'solutions'} come from asking better questions, not having all the answers. What question is guiding your work today? 🤔 #ThoughtLeadership"

3. 📈 "3 lessons I learned about ${topic || 'growth'}:
   • Start before you're ready
   • Consistency > Perfection
   • Community amplifies everything

   Which resonates most with you? 👇"

Would you like me to refine any of these or create more variations?`,
      tasks: [{ id: Date.now().toString(), type: 'Tweet', description: `Generate tweets about ${topic || 'general topics'}`, status: 'completed' }]
    };
  }

  // Instagram post
  if (lowerMessage.includes('instagram') || lowerMessage.includes('ig post')) {
    const topic = userMessage.replace(/generate|create|write|instagram|ig|post|caption|about|for|a|an|the/gi, '').trim();
    return {
      response: `📸 Instagram Post Caption${topic ? ` for ${topic}` : ''}:

✨ ${topic || 'Your journey'} begins with a single step, but it's the consistent ones that create the path. 🌟

Every day is a chance to:
🔹 Learn something new
🔹 Connect authentically
🔹 Share your unique perspective
🔹 Inspire someone's journey

The magic happens when you show up, even on the days when it feels hard. Keep going—your story matters. 💫

What's one small step you're taking today? Drop it in the comments! 👇

---

**Hashtag suggestions:**
#MotivationMonday #PersonalGrowth #Inspiration #MindsetMatters #SuccessJourney #DailyMotivation #GrowthMindset #AuthenticLiving #PurposeDriven #KeepGoing

**Best time to post:**
• Weekdays: 11am - 1pm, 7pm - 9pm
• Weekends: 10am - 12pm

Would you like me to create a carousel post or reel script instead?`,
      tasks: [{ id: Date.now().toString(), type: 'Instagram', description: `Create Instagram post about ${topic || 'inspiration'}`, status: 'completed' }]
    };
  }

  // LinkedIn post
  if (lowerMessage.includes('linkedin') || lowerMessage.includes('professional')) {
    const topic = userMessage.replace(/generate|create|write|linkedin|professional|post|about|for|a|an|the/gi, '').trim();
    return {
      response: `💼 LinkedIn Post${topic ? ` about ${topic}` : ''}:

**The ${topic || 'future of work'} is being written right now.**

After ${topic ? `working in ${topic}` : 'years of experience'}, I've noticed a pattern: The most successful professionals aren't the ones with all the answers—they're the ones who ask the best questions.

Here's what I've learned:

1️⃣ **Adaptability > Expertise** – Industries change. Those who evolve with them thrive.

2️⃣ **Network = Net Worth** – Your connections amplify your impact. Invest in relationships, not just skills.

3️⃣ **Consistent Action > Perfect Plans** – Progress happens in the doing, not in endless preparation.

The question isn't whether ${topic || 'the landscape'} will change—it's whether you'll be ready when it does.

💡 What's one shift you're seeing in your industry? Let's discuss in the comments.

---

**Engagement strategy:**
• Tag 2-3 relevant connections to start conversation
• Respond to comments within the first hour
• Use 3-5 hashtags: #Leadership #ProfessionalDevelopment #CareerGrowth #Innovation #FutureOfWork

**Best time to post:**
• Tuesday-Thursday, 8am - 10am or 12pm - 2pm

Would you like me to help you create a document or article post instead?`,
      tasks: [{ id: Date.now().toString(), type: 'LinkedIn', description: `Create LinkedIn post about ${topic || 'professional development'}`, status: 'completed' }]
    };
  }

  // Content calendar
  if (lowerMessage.includes('content calendar') || lowerMessage.includes('schedule') || lowerMessage.includes('7-day') || lowerMessage.includes('week')) {
    const topic = userMessage.replace(/content|calendar|schedule|create|generate|7-day|week|for|about|a|an|the/gi, '').trim();
    return {
      response: `📅 7-Day Content Calendar${topic ? ` for ${topic}` : ''}:

**Monday - Motivation**
🎯 Platform: Instagram + Twitter
📝 Theme: Week kickoff inspiration
💡 Content: Share a motivational quote or success story
⏰ Time: 9am

**Tuesday - Tips & Education**
🎯 Platform: LinkedIn + Facebook
📝 Theme: Value-driven educational content
💡 Content: "3 Tips for ${topic || 'productivity'}" carousel/thread
⏰ Time: 12pm

**Wednesday - Engagement**
🎯 Platform: Twitter + Instagram Stories
📝 Theme: Community interaction
💡 Content: Poll or question to spark conversation
⏰ Time: 3pm

**Thursday - Thought Leadership**
🎯 Platform: LinkedIn
📝 Theme: Industry insights or personal experience
💡 Content: Long-form post about ${topic || 'trends in your field'}
⏰ Time: 10am

**Friday - Behind-the-Scenes**
🎯 Platform: Instagram + Facebook
📝 Theme: Authentic connection
💡 Content: BTS look at your process or week recap
⏰ Time: 5pm

**Saturday - User-Generated Content**
🎯 Platform: Instagram
📝 Theme: Community spotlight
💡 Content: Share or repost community content
⏰ Time: 11am

**Sunday - Planning & Reflection**
🎯 Platform: Twitter thread
📝 Theme: Week ahead preview or lessons learned
💡 Content: "This week I learned..." or "Coming up next week..."
⏰ Time: 7pm

**Pro tips:**
• Batch create content on Monday for the week
• Use scheduling tools like Buffer or Hootsuite
• Keep a content bank of evergreen posts
• Monitor engagement and adjust times based on your audience

Need help creating specific content for any of these days?`,
      tasks: [{ id: Date.now().toString(), type: 'Calendar', description: `Create 7-day content calendar${topic ? ` for ${topic}` : ''}`, status: 'completed' }]
    };
  }

  // Trending topics
  if (lowerMessage.includes('trend') || lowerMessage.includes('trending') || lowerMessage.includes('hashtag')) {
    const niche = userMessage.replace(/trending|trend|topics|hashtag|in|about|for|what|are|the/gi, '').trim();
    return {
      response: `📈 Trending Topics & Hashtags${niche ? ` in ${niche}` : ''}:

**Hot Topics Right Now:**

1️⃣ **AI & Automation**
   • ChatGPT and generative AI applications
   • Automation in workflows
   • AI ethics and responsibility

2️⃣ **Sustainable Practices**
   • Green technology
   • Eco-friendly business practices
   • Climate-conscious consumer trends

3️⃣ **Remote Work Evolution**
   • Hybrid work models
   • Digital nomad lifestyle
   • Work-life integration

4️⃣ **Personal Branding**
   • Thought leadership
   • Authentic storytelling
   • Micro-influencer marketing

5️⃣ **Mental Health & Wellness**
   • Workplace wellness
   • Mindfulness practices
   • Burnout prevention

**Trending Hashtags:**
💫 General: #MondayMotivation #ThrowbackThursday #FridayFeeling
🚀 Business: #Entrepreneurship #StartupLife #BusinessGrowth #Innovation
💼 Professional: #CareerDevelopment #Leadership #Networking
🎨 Creative: #ContentCreator #CreativeProcess #DesignThinking
🌱 Lifestyle: #SelfCare #Mindfulness #PersonalGrowth

**Platform-Specific Trending:**
• **Twitter:** Real-time news, #TechTwitter, industry-specific tags
• **Instagram:** #Reels, aesthetic tags, lifestyle hashtags
• **LinkedIn:** #OpenToWork, #Hiring, industry thought leadership
• **TikTok:** Sound-based trends, challenges, educational content

**How to capitalize on trends:**
✅ Add your unique perspective
✅ Act quickly—trends have short lifespans
✅ Stay authentic to your brand
✅ Use 3-5 relevant hashtags per post
✅ Engage with trending conversations

Want me to help you create content around any of these trends?`,
      tasks: [{ id: Date.now().toString(), type: 'Trends', description: `Analyze trending topics${niche ? ` in ${niche}` : ''}`, status: 'completed' }]
    };
  }

  // Engagement tips
  if (lowerMessage.includes('engagement') || lowerMessage.includes('tips') || lowerMessage.includes('grow') || lowerMessage.includes('reach')) {
    return {
      response: `🚀 Proven Engagement Strategies:

**Content Strategy:**

1️⃣ **Post Consistently**
   • Minimum 3-5x per week
   • Find your optimal frequency
   • Use scheduling tools

2️⃣ **Create Value First**
   • 80% value, 20% promotion
   • Educate, entertain, or inspire
   • Solve problems for your audience

3️⃣ **Use Hooks**
   • Start with attention-grabbing first lines
   • "Stop scrolling if you..."
   • Ask compelling questions

**Engagement Tactics:**

✅ **Respond Quickly** (within 1 hour)
   • Reply to comments and DMs
   • Ask follow-up questions
   • Show genuine interest

✅ **Use Call-to-Actions**
   • "What do you think?"
   • "Drop a 💡 if you agree"
   • "Tag someone who needs this"

✅ **Leverage Stories & Reels**
   • Behind-the-scenes content
   • Quick tips and tutorials
   • Interactive stickers/polls

✅ **Collaborate**
   • Tag relevant accounts
   • Guest post opportunities
   • Cross-promote with others

**Platform-Specific Tips:**

📱 **Instagram:**
• First 3-5 hashtags matter most
• Post when your audience is most active
• Use carousel posts (higher engagement)

🐦 **Twitter:**
• Tweet threads perform well
• Engage in trending conversations
• Use images/videos (higher RT rate)

💼 **LinkedIn:**
• Long-form posts (1,300-2,000 characters)
• Personal stories resonate
• Comment on others' posts

📘 **Facebook:**
• Video content gets 135% more reach
• Ask questions to spark discussion
• Create/join relevant groups

**Analytics to Track:**
📊 Engagement rate (likes + comments + shares / followers)
📊 Reach and impressions
📊 Best posting times
📊 Top performing content types
📊 Follower growth rate

**Pro Tips:**
💡 Quality > Quantity always
💡 Authenticity builds trust
💡 Test different formats
💡 Study your analytics weekly
💡 Engage with your niche community

Want specific advice for a particular platform or content type?`,
      tasks: [{ id: Date.now().toString(), type: 'Strategy', description: 'Provide engagement tips and strategies', status: 'completed' }]
    };
  }

  // Default helpful response
  return {
    response: `I can help you with many social media tasks! Here are some things you can ask me:

📝 **Content Creation:**
• "Create a tweet about [topic]"
• "Write an Instagram caption for [topic]"
• "Generate a LinkedIn post about [topic]"

📅 **Planning:**
• "Create a 7-day content calendar"
• "What are the best times to post?"
• "Help me plan content for [niche]"

📈 **Strategy:**
• "What are trending topics in [niche]?"
• "Give me engagement tips"
• "Suggest hashtags for [topic]"

💡 **Optimization:**
• "How can I grow my following?"
• "Analyze my content strategy"
• "Best practices for [platform]"

What would you like help with specifically?`,
  };
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const result = generateResponse(message, history || []);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
