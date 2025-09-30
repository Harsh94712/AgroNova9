import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { addDocument, getUserDocuments } from "@/lib/firestore";
import { useAuth } from "@/contexts/AuthContext";
import { useUserStats } from "@/contexts/UserStatsContext";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface QuizSet {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  icon: string;
  color: string;
}

const quizSets: QuizSet[] = [
  {
    id: 'crop_basics',
    title: 'Crop Basics',
    description: 'Fundamental knowledge about crops and farming',
    icon: '🌾',
    color: 'bg-green-500',
    questions: [
      {
        id: 1,
        question: "What is the best time to water crops?",
        options: ["Early morning", "Noon", "Evening", "Night"],
        correct: 0,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 2,
        question: "Which season is best for planting wheat in India?",
        options: ["Summer", "Monsoon", "Winter", "Spring"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 3,
        question: "Which nutrient is most important for leaf growth?",
        options: ["Phosphorus", "Nitrogen", "Potassium", "Calcium"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 4,
        question: "What does NPK stand for in fertilizers?",
        options: ["Nitrogen-Phosphorus-Potassium", "Natural-Plant-Killer", "New-Plant-Knowledge", "Nutrient-Plant-Kit"],
        correct: 0,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 5,
        question: "What is the optimal pH range for most crops?",
        options: ["4.0-5.0", "6.0-7.0", "8.0-9.0", "9.0-10.0"],
        correct: 1,
        points: 20,
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'soil_health',
    title: 'Soil Health',
    description: 'Understanding soil composition and health',
    icon: '🌱',
    color: 'bg-amber-600',
    questions: [
      {
        id: 1,
        question: "Which is an organic fertilizer?",
        options: ["Urea", "Compost", "DAP", "NPK"],
        correct: 1,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 2,
        question: "What makes soil acidic?",
        options: ["Too much water", "Excess organic matter", "High rainfall", "Too much sunlight"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 3,
        question: "What percentage of organic matter is ideal in soil?",
        options: ["1-2%", "3-5%", "8-10%", "15-20%"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 4,
        question: "Which element is most abundant in soil?",
        options: ["Nitrogen", "Phosphorus", "Oxygen", "Carbon"],
        correct: 2,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 5,
        question: "Which microorganism fixes nitrogen in soil?",
        options: ["E. coli", "Rhizobium", "Salmonella", "Streptococcus"],
        correct: 1,
        points: 20,
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'pest_management',
    title: 'Pest Management',
    description: 'Identifying and controlling agricultural pests',
    icon: '🐛',
    color: 'bg-red-500',
    questions: [
      {
        id: 1,
        question: "What is IPM in agriculture?",
        options: ["Integrated Pest Management", "Internal Plant Management", "Irrigation Planning Method", "Indian Pest Manual"],
        correct: 0,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 2,
        question: "Which insect is beneficial for crops?",
        options: ["Aphids", "Caterpillars", "Bees", "Locusts"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 3,
        question: "Which is a biological pest control method?",
        options: ["Pesticide spray", "Ladybugs for aphids", "Burning crops", "Chemical fumigation"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 4,
        question: "What attracts pests to crops most?",
        options: ["Healthy plants", "Stressed/weak plants", "Dry soil", "Cold weather"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 5,
        question: "What is the economic threshold in pest management?",
        options: ["Maximum pest population", "Point where control cost equals crop loss", "Minimum pesticide dose", "Harvest time limit"],
        correct: 1,
        points: 20,
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'water_management',
    title: 'Water Management',
    description: 'Efficient irrigation and water conservation',
    icon: '💧',
    color: 'bg-blue-500',
    questions: [
      {
        id: 1,
        question: "Which irrigation method saves the most water?",
        options: ["Flood irrigation", "Sprinkler", "Drip irrigation", "Furrow irrigation"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 2,
        question: "When should you avoid watering plants?",
        options: ["Early morning", "Late evening", "Midday sun", "Before sunrise"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 3,
        question: "What is water use efficiency?",
        options: ["Water saved per day", "Crop yield per unit water used", "Irrigation frequency", "Rainfall measurement"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 4,
        question: "What is mulching used for?",
        options: ["Pest control", "Water conservation", "Soil aeration", "Plant support"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 5,
        question: "What is the crop coefficient (Kc) used for?",
        options: ["Soil pH calculation", "Fertilizer dosage", "Evapotranspiration estimation", "Pest population count"],
        correct: 2,
        points: 20,
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'sustainable_farming',
    title: 'Sustainable Farming',
    description: 'Eco-friendly and sustainable agricultural practices',
    icon: '♻️',
    color: 'bg-emerald-500',
    questions: [
      {
        id: 1,
        question: "Crop rotation helps in:",
        options: ["Soil fertility", "Pest control", "Both", "Neither"],
        correct: 2,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 2,
        question: "What is organic farming?",
        options: ["Using only machines", "Farming without chemicals", "Growing only vegetables", "Indoor farming"],
        correct: 1,
        points: 10,
        difficulty: 'easy'
      },
      {
        id: 3,
        question: "What is agroforestry?",
        options: ["Only growing trees", "Combining trees with crops/livestock", "Forest conservation", "Tree cutting methods"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 4,
        question: "What is companion planting?",
        options: ["Planting alone", "Growing different crops together", "Using machines", "Harvesting method"],
        correct: 1,
        points: 15,
        difficulty: 'medium'
      },
      {
        id: 5,
        question: "Which practice reduces carbon footprint in farming?",
        options: ["Heavy machinery use", "No-till farming", "Excessive fertilizers", "Monoculture"],
        correct: 1,
        points: 20,
        difficulty: 'hard'
      }
    ]
  }
];

export const Quiz = () => {
  const { user } = useAuth();
  const { addPoints, updateQuizScore, takeQuiz } = useUserStats();
  const [selectedQuiz, setSelectedQuiz] = useState<QuizSet | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswer = async (answerIndex: number) => {
    if (!selectedQuiz) return;
    
    setSelectedAnswer(answerIndex);
    
    setTimeout(async () => {
      const isCorrect = answerIndex === selectedQuiz.questions[currentQuestion].correct;
      const questionPoints = isCorrect ? selectedQuiz.questions[currentQuestion].points : 0;
      
      if (isCorrect) {
        setScore(prev => prev + questionPoints);
      }
      
      if (currentQuestion < selectedQuiz.questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        const finalScore = score + questionPoints;
        const maxScore = selectedQuiz.questions.reduce((sum, q) => sum + q.points, 0);
        const percentage = Math.round((finalScore / maxScore) * 100);
        
        setQuizComplete(true);
        
        // Update user stats
        await addPoints(finalScore);
        await updateQuizScore(percentage);
        
        // Save quiz result
        if (user) {
          await addDocument('quiz_results', {
            userId: user.email,
            quizId: selectedQuiz.id,
            score: finalScore,
            totalQuestions: selectedQuiz.questions.length,
            completedAt: new Date()
          });
        }
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizComplete(false);
    setSelectedQuiz(null);
  };

  const startQuiz = async (quiz: QuizSet) => {
    await takeQuiz(); // Track quiz attempt
    setSelectedQuiz(quiz);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizComplete(false);
  };

  // Quiz selection screen
  if (!selectedQuiz) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Agriculture Quizzes</h2>
          <p className="text-muted-foreground mt-1">Choose a quiz topic to test your farming knowledge</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quizSets.map((quiz) => (
            <Card key={quiz.id} className="hover:shadow-lg transition-all cursor-pointer" onClick={() => startQuiz(quiz)}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${quiz.color} text-white text-2xl`}>
                    {quiz.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{quiz.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{quiz.questions.length} questions</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{quiz.description}</p>
                <div className="flex gap-2 mb-4">
                  {quiz.questions.map((q) => (
                    <Badge key={q.id} variant="outline" className={`text-xs ${
                      q.difficulty === 'easy' ? 'border-green-500 text-green-600' :
                      q.difficulty === 'medium' ? 'border-yellow-500 text-yellow-600' :
                      'border-red-500 text-red-600'
                    }`}>
                      {q.points}pts
                    </Badge>
                  ))}
                </div>
                <Button className="w-full">
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Quiz completion screen
  if (quizComplete) {
    const maxScore = selectedQuiz.questions.reduce((sum, q) => sum + q.points, 0);
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            {selectedQuiz.title} Complete!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-6xl mb-4">{selectedQuiz.icon}</div>
          <div className="text-4xl font-bold text-primary">{score} Points</div>
          <p className="text-muted-foreground">
            You scored {score} out of {maxScore} points!
          </p>
          <div className="flex gap-2 justify-center">
            <Button onClick={resetQuiz} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Quizzes
            </Button>
            <Button onClick={() => startQuiz(selectedQuiz)}>
              Retake Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Quiz question screen
  const question = selectedQuiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / selectedQuiz.questions.length) * 100;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={resetQuiz}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="flex items-center gap-2">
              {selectedQuiz.icon} {selectedQuiz.title}
            </CardTitle>
          </div>
          <div className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {selectedQuiz.questions.length}
          </div>
        </div>
        <Progress value={progress} className="w-full" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className={`${
            question.difficulty === 'easy' ? 'border-green-500 text-green-600' :
            question.difficulty === 'medium' ? 'border-yellow-500 text-yellow-600' :
            'border-red-500 text-red-600'
          }`}>
            {question.difficulty.toUpperCase()}
          </Badge>
          <Badge variant="secondary">
            {question.points} points
          </Badge>
        </div>
        
        <div className="text-lg font-medium">{question.question}</div>
        
        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className={`justify-start h-auto p-4 ${
                selectedAnswer !== null
                  ? index === question.correct
                    ? "bg-green-100 border-green-500 text-green-700"
                    : selectedAnswer === index
                    ? "bg-red-100 border-red-500 text-red-700"
                    : ""
                  : ""
              }`}
              onClick={() => selectedAnswer === null && handleAnswer(index)}
              disabled={selectedAnswer !== null}
            >
              <div className="flex items-center gap-2">
                {selectedAnswer !== null && (
                  <>
                    {index === question.correct && <CheckCircle className="h-4 w-4" />}
                    {selectedAnswer === index && index !== question.correct && <XCircle className="h-4 w-4" />}
                  </>
                )}
                {option}
              </div>
            </Button>
          ))}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Current Score: {score} points
        </div>
      </CardContent>
    </Card>
  );
};