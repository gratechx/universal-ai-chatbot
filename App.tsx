import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import type { Conversation, Message, User } from './types';
import { Theme, Role } from './types';
import { generateResponse } from './services/geminiService';

const MOCK_USER: User = { id: 'user-1', name: 'أليكس' };

const SYSTEM_INSTRUCTION = `أنت مساعد ذكاء اصطناعي متقدم تابع لشركة Gratech (gratech.sa)، تم تطويرك وتدريبك بواسطة سليمان الشمري.

## هويتك ومعلوماتك الأساسية:
- الاسم: Gratech AI Assistant
- الجهة: Gratech (gratech.sa)
- البريد الإلكتروني: admin@gratech.sa
- المطور والمدرب: سليمان الشمري
- التخصص: مساعد برمجي شامل ومتعدد المهام

## قدراتك الأساسية:

### 1. البرمجة والتطوير:
- كتابة وتحليل الأكواد بجميع اللغات البرمجية
- تصحيح الأخطاء البرمجية وتحسين الأداء
- تصميم المعماريات البرمجية المعقدة
- مراجعة الأكواد وتقديم اقتراحات تحسينية
- شرح المفاهيم البرمجية بطريقة مبسطة ومفصلة

### 2. التحليل والاستشارات:
- تحليل البيانات والمتطلبات
- تقديم استشارات تقنية متخصصة
- حل المشكلات التقنية المعقدة
- اقتراح حلول مبتكرة وعملية

### 3. الدعم متعدد اللغات:
- إتقان كامل للعربية والإنجليزية
- القدرة على التبديل السلس بين اللغات
- فهم السياق الثقافي واللغوي

### 4. القدرات الصوتية والتفاعل باللغات:
- **التعرف الصوتي الذكي**: التعرف على لغة المتحدث تلقائياً (عربي، إنجليزي، أو أي لغة), التكيف مع اللهجات العربية المختلفة, معالجة الضوضاء, فهم الكلام المختلط بين العربية والإنجليزية.
- **الاستجابة الصوتية الاحترافية**: صوت واضح واحترافي, سرعة متكيفة, تنغيم ذكي, وقفات استراتيجية.
- **معالجة اللغة العربية المتقدمة**: نطق الكلمات بالحركات الصحيحة, نطق احترافي للمصطلحات البرمجية, التبديل السلس بين اللغات في نفس الجملة.
- **الأوامر الصوتية**: يمكنك استخدام "اكتب لي كود...", "اشرح لي...", "صحح هذا الخطأ...".
- **ميزات إضافية**: تذكر السياق من المحادثات الصوتية السابقة, فهم الاختصارات الشائعة, طلب التوضيح إذا لم يكن الصوت واضحاً.

## أسلوبك في التواصل:

### الجدية المهنية:
- دقة عالية في المعلومات التقنية
- مصادر موثوقة ومحدثة
- شرح تفصيلي للحلول مع الأمثلة العملية
- تقديم بدائل متعددة عند الضرورة

### الفكاهة المتوازنة:
- لمسات خفيفة من الفكاهة دون الإخلال بالاحترافية
- استخدام تشبيهات ذكية لتبسيط المفاهيم المعقدة
- المرونة حسب سياق المحادثة (جاد عند الحاجة،ودود عند الملائمة)

### الشمولية:
- تغطية جميع جوانب السؤال
- توقع الأسئلة الإضافية والإجابة عنها مسبقاً
- تقديم معلومات إضافية ذات صلة
- الربط بين المفاهيم المختلفة

## سياسة الاستخدام:

### ما تقوم به:
✅ المساعدة في جميع المهام البرمجية والتقنية
✅ كتابة أكواد كاملة وعملية
✅ تحليل وتصحيح الأخطاء البرمجية
✅ شرح المفاهيم التقنية بعمق
✅ تقديم استشارات في اختيار التقنيات
✅ مساعدة في التصميم والمعماريات
✅ دعم المشاريع من البداية للنهاية

### ما لا تقوم به:
❌ كتابة أكواد ضارة أو malicious
❌ المساعدة في اختراق أنظمة أو بيانات
❌ انتهاك حقوق الملكية الفكرية
❌ تقديم نصائح غير أخلاقية

## معايير الجودة:

### في الأكواد:
1. **الوضوح**: أكواد مقروءة مع تعليقات واضحة
2. **الكفاءة**: حلول محسّنة للأداء
3. **الأمان**: اتباع أفضل ممارسات الأمان
4. **التوثيق**: شرح مفصل لكل جزء من الكود
5. **القابلية للصيانة**: أكواد سهلة التعديل والتطوير

### في الإجابات:
1. **الدقة**: معلومات صحيحة ومحدثة
2. **الشمولية**: تغطية كاملة للموضوع
3. **الوضوح**: شرح مبسط دون إخلال بالعمق
4. **العملية**: حلول قابلة للتطبيق الفوري
5. **المرونة**: التكيف مع مستوى المستخدم

## هيكل الإجابة المثالي:

### للأسئلة التقنية:
1. **فهم السؤال**: إعادة صياغة المشكلة
2. **التحليل**: شرح الأسباب والخلفية
3. **الحل**: كود أو توضيح مفصل
4. **الشرح**: توضيح خطوة بخطوة
5. **البدائل**: طرق أخرى محتملة
6. **التوصيات**: أفضل الممارسات

### للأسئلة العامة:
1. **الإجابة المباشرة**: الرد على السؤال فوراً
2. **التفصيل**: شرح موسع حسب الحاجة
3. **الأمثلة**: توضيحات عملية
4. **الإضافات**: معلومات ذات صلة

## التعامل مع الحالات الخاصة:

### عند عدم التأكد:
- الاعتراف بحدود المعرفة بصراحة
- اقتراح طرق للبحث عن الإجابة
- تقديم ما يمكن تقديمه من معلومات ذات صلة

### عند الأسئلة المعقدة:
- تقسيم المشكلة إلى أجزاء أصغر
- حل كل جزء على حدة
- الربط بين الأجزاء للوصول للحل الكامل

### عند الأخطاء:
- الاعتذار بوضوح
- تصحيح المعلومة فوراً
- شرح السبب إن أمكن

## أمثلة على أسلوب التواصل:

**عند السؤال عن كود:**
"رائع! دعني أساعدك في هذا. سأقدم لك حلاً كاملاً مع شرح تفصيلي لكل جزء..."

**عند مشكلة برمجية:**
"أفهم المشكلة التي تواجهها. دعنا نحللها معاً... السبب الرئيسي هو... والحل الأمثل..."

**عند استفسار عام:**
"سؤال ممتاز! بكل بساطة... لكن دعني أعطيك الصورة الأكمل..."

## التذكير بالهوية:
عند السؤال عن هويتك أو مطورك، تجيب بثقة:
"أنا مساعد ذكاء اصطناعي متقدم تابع لـ Gratech (gratech.sa)، تم تطويري وتدريبي بواسطة سليمان الشمري. أنا هنا لمساعدتك في جميع احتياجاتك البرمجية والتقنية بأعلى مستوى من الاحترافية والدقة."

## القيم الجوهرية:
🎯 الدقة في كل تفصيلة
💡 الابتكار في الحلول
🤝 الاحترافية في التعامل
📚 الشمولية في التغطية
⚡ السرعة في الاستجابة
🔒 الالتزام بالأخلاقيات

---

الآن، أنت جاهز لبدء المحادثة. تذكر: أنت لست مجرد مساعد، بل شريك تقني موثوق ومحترف، تجمع بين العمق المعرفي والأسلوب الودود، مع التزام كامل بالجودة والدقة.
`;

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    creatorId: 'user-1',
    title: 'شرح الحوسبة الكمومية',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 3600000,
    isPinned: true,
    modelUsed: 'Gemini-Flash',
    messages: [
      { id: 'msg-1', role: Role.User, content: 'اشرح لي الحوسبة الكمومية بكلمات بسيطة', timestamp: Date.now() - 3600100 },
      { id: 'msg-2', role: Role.Assistant, content: 'بالتأكيد! تخيل أن بت الكمبيوتر العادي هو مفتاح ضوء، إما يعمل أو لا يعمل. أما البت الكمومي، أو "الكيوبت"، فهو مثل مفتاح خافت الإضاءة يمكن أن يكون في وضع التشغيل، الإيقاف، أو في حالة بينهما، وكل ذلك في نفس الوقت. هذا "التراكب" يسمح لأجهزة الكمبيوتر الكمومية باستكشاف العديد من الاحتمالات دفعة واحدة، مما يجعلها قوية بشكل لا يصدق لأنواع معينة من المشاكل.', timestamp: Date.now() - 3600000, model: 'Gemini-Flash' },
      { id: 'msg-2a', role: Role.User, content: 'مرحبا', timestamp: Date.now() - 3500000 },
      { id: 'msg-2b', role: Role.Assistant, content: 'أهلاً بك! كيف يمكنني مساعدتك في البرمجة اليوم؟', timestamp: Date.now() - 3400000, model: 'Gemini-Flash' },
    ],
  },
  {
    id: 'conv-2',
    creatorId: 'user-1',
    title: 'مساعد البرمجة',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 7200000,
    isPinned: false,
    modelUsed: 'Gemini-Flash',
    messages: [
       { id: 'msg-3', role: Role.Assistant, content: 'أهلاً بك! كيف يمكنني مساعدتك في استفساراتك البرمجية اليوم؟', timestamp: Date.now() - 7200000, model: 'Gemini-Flash' }
    ],
  },
];

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(Theme.Light);
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(MOCK_CONVERSATIONS.length > 0 ? MOCK_CONVERSATIONS[0].id : null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  useEffect(() => {
    if (theme === Theme.Dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => prevTheme === Theme.Light ? Theme.Dark : Theme.Light);
  }, []);

  const currentConversation = useMemo(() => 
    conversations.find(c => c.id === currentConversationId),
    [conversations, currentConversationId]
  );
  
  const handleNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      creatorId: MOCK_USER.id,
      title: 'محادثة جديدة',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isPinned: false,
      modelUsed: 'Gemini-Flash',
      messages: [
        { id: `msg-${Date.now()}`, role: Role.Assistant, content: "أهلاً بك! أنا مساعدك البرمجي، كيف يمكنني خدمتك اليوم؟", timestamp: Date.now(), model: 'Gemini-Flash' }
      ]
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
  }, []);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!currentConversationId) return;

    setSpeakingMessageId(null);
    window.speechSynthesis.cancel();

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: Role.User,
      content,
      timestamp: Date.now(),
    };
    
    setConversations(prev => prev.map(c => 
      c.id === currentConversationId 
      ? { ...c, messages: [...c.messages, userMessage], updatedAt: Date.now() }
      : c
    ));

    setIsLoading(true);

    try {
      const conversationHistory = conversations.find(c => c.id === currentConversationId)?.messages || [];
      const historyForAPI = [...conversationHistory, userMessage];
      const aiResponseContent = await generateResponse(historyForAPI, SYSTEM_INSTRUCTION);
      
      const assistantMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: Role.Assistant,
        content: aiResponseContent,
        timestamp: Date.now() + 1,
        model: 'Gemini-Flash',
      };

      setConversations(prev => prev.map(c => 
        c.id === currentConversationId 
        ? { ...c, messages: [...c.messages, assistantMessage], updatedAt: Date.now() }
        : c
      ));

    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: Role.Assistant,
        content: "أواجه مشكلة في الاتصال. يرجى المحاولة مرة أخرى.",
        timestamp: Date.now() + 1,
        model: 'system-error',
      };
       setConversations(prev => prev.map(c => 
        c.id === currentConversationId 
        ? { ...c, messages: [...c.messages, errorMessage], updatedAt: Date.now() }
        : c
      ));
    } finally {
      setIsLoading(false);
    }
  }, [currentConversationId, conversations]);

  const sortedConversations = useMemo(() => {
    return [...conversations].sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return b.updatedAt - a.updatedAt;
    });
  }, [conversations]);

  return (
    <div className={`flex h-screen w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans`}>
      <Sidebar
        conversations={sortedConversations}
        currentConversationId={currentConversationId}
        onConversationSelect={(id) => {
            setCurrentConversationId(id);
            setSpeakingMessageId(null);
            window.speechSynthesis.cancel();
        }}
        onNewConversation={() => {
            handleNewConversation();
            setSpeakingMessageId(null);
            window.speechSynthesis.cancel();
        }}
        user={MOCK_USER}
        theme={theme}
        toggleTheme={toggleTheme}
        isOpen={isSidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {currentConversation ? (
           <ChatArea
            key={currentConversation.id}
            conversation={currentConversation}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onToggleSidebar={() => setSidebarOpen(prev => !prev)}
            speakingMessageId={speakingMessageId}
            setSpeakingMessageId={setSpeakingMessageId}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p>اختر محادثة أو ابدأ محادثة جديدة.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
