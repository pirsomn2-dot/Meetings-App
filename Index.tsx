import { Quiz } from "@/components/Quiz";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>בלבול - התאמת ישיבה תיכונית | מצא את הישיבה המתאימה לך</title>
        <meta 
          name="description" 
          content="שאלון קצר ומהיר שעוזר לתלמידים למצוא את הישיבה התיכונית המתאימה להם. 15 שאלות פשוטות, תוצאות מותאמות אישית." 
        />
        <meta name="keywords" content="ישיבה תיכונית, התאמה, שאלון, חינוך דתי, בני עקיבא" />
        <meta property="og:title" content="בלבול - התאמת ישיבה תיכונית" />
        <meta property="og:description" content="מצא את הישיבה התיכונית שמתאימה לך בעזרת שאלון קצר ופשוט" />
        <link rel="canonical" href="https://bilbul.lovable.app" />
      </Helmet>
      
      <main>
        <Quiz />
      </main>
    </>
  );
};

export default Index;
