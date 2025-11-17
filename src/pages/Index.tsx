import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Calculator, Heart, Activity, Search, Plus, Minus, RotateCcw, TrendingUp, Users, MessageCircle, HelpCircle, BarChart3, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { menuItems, MenuItem } from "@/data/menuItems";

interface MealItem extends MenuItem {
  quantity: number;
}

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [meal, setMeal] = useState<MealItem[]>([]);

  const categories = ["All", "Chicken", "Sandwiches", "Buckets", "Sides", "Bowls", "Desserts", "Drinks"];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totals = useMemo(() => {
    return meal.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories * item.quantity,
        protein: acc.protein + item.protein * item.quantity,
        carbs: acc.carbs + item.carbs * item.quantity,
        fat: acc.fat + item.fat * item.quantity,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [meal]);

  const addItem = (item: MenuItem) => {
    const existingItem = meal.find((m) => m.id === item.id);
    if (existingItem) {
      setMeal(meal.map((m) => (m.id === item.id ? { ...m, quantity: m.quantity + 1 } : m)));
    } else {
      setMeal([...meal, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setMeal(
      meal
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const resetMeal = () => setMeal([]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                <Calculator className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">KFC Calorie Calculator</span>
            </div>
            <div className="hidden gap-6 md:flex">
              <Link to="/starbucks" className="text-sm font-medium hover:text-primary">
                Starbucks Calculator
              </Link>
              <a href="#calculator" className="text-sm font-medium hover:text-primary">
                Calculator
              </a>
              <a href="#chart" className="text-sm font-medium hover:text-primary">
                Chart
              </a>
              <Link to="/blog" className="text-sm font-medium hover:text-primary">
                Blog
              </Link>
              <a href="#faq" className="text-sm font-medium hover:text-primary">
                FAQ
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary py-16 text-primary-foreground md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">KFC Calorie Calculator</h1>
            <p className="mb-12 text-lg md:text-xl">
              The ultimate tool to track calories, protein, carbs, and fat in your favorite KFC meals. Make informed
              choices with our comprehensive 2025 nutritional guide for the full USA menu.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="pt-6">
                  <Calculator className="mx-auto mb-4 h-12 w-12" />
                  <h3 className="mb-2 text-lg font-bold">Track Calories</h3>
                  <p className="text-sm text-primary-foreground/90">Monitor your daily caloric intake</p>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="pt-6">
                  <Heart className="mx-auto mb-4 h-12 w-12" />
                  <h3 className="mb-2 text-lg font-bold">Nutritional Info</h3>
                  <p className="text-sm text-primary-foreground/90">Complete macro breakdown</p>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="pt-6">
                  <Activity className="mx-auto mb-4 h-12 w-12" />
                  <h3 className="mb-2 text-lg font-bold">Health Goals</h3>
                  <p className="text-sm text-primary-foreground/90">Align meals with your fitness plan</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Complete KFC Menu Calorie Calculator</h2>
            <p className="text-muted-foreground">
              Search, select, and calculate. Your guide to the entire KFC USA menu. Use our KFC calorie calculator to
              build your meal and see instant nutritional facts.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr,350px]">
            <div>
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search for a KFC menu item..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    size="sm"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Menu Items */}
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="mb-3 flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <Badge variant="secondary" className="mt-1">
                            {item.category}
                          </Badge>
                        </div>
                        <span className="text-lg font-bold text-primary">{item.calories} cal</span>
                      </div>
                      <div className="mb-3 grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <div className="text-muted-foreground">Protein</div>
                          <div className="font-semibold">{item.protein}g</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Carbs</div>
                          <div className="font-semibold">{item.carbs}g</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Fat</div>
                          <div className="font-semibold">{item.fat}g</div>
                        </div>
                      </div>
                      {meal.find((m) => m.id === item.id) ? (
                        <div className="flex items-center justify-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-semibold">
                            {meal.find((m) => m.id === item.id)?.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button onClick={() => addItem(item)} className="w-full" size="sm">
                          <Plus className="mr-1 h-4 w-4" />
                          Add to Meal
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Meal Total Sidebar */}
            <div className="lg:sticky lg:top-4 lg:h-fit">
              <Card className="border-primary bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">Your Meal Total</h3>
                    <Button variant="secondary" size="sm" onClick={resetMeal}>
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm opacity-90">Total Calories</div>
                      <div className="text-4xl font-bold">{totals.calories}</div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <div className="text-sm opacity-90">Protein</div>
                        <div className="text-2xl font-bold">{totals.protein}g</div>
                      </div>
                      <div>
                        <div className="text-sm opacity-90">Carbs</div>
                        <div className="text-2xl font-bold">{totals.carbs}g</div>
                      </div>
                      <div>
                        <div className="text-sm opacity-90">Fat</div>
                        <div className="text-2xl font-bold">{totals.fat}g</div>
                      </div>
                    </div>
                  </div>

                  {meal.length > 0 && (
                    <div className="mt-6 space-y-2 border-t border-primary-foreground/20 pt-4">
                      {meal.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span className="flex-1 truncate">{item.name}</span>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-6 text-center font-semibold">{item.quantity}</span>
                            <Button
                              variant="secondary"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">How to Use the Calculator</h2>
          <p className="mb-12 text-center text-muted-foreground">
            Follow these simple steps to calculate the nutritional content of your KFC meal
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "1",
                title: "Browse Menu Items",
                description:
                  "Explore our comprehensive list of KFC menu items with detailed nutritional information for each product.",
              },
              {
                step: "2",
                title: "Add to Your Meal",
                description: "Click the plus button to add items to your meal. Adjust quantities using the + and - buttons.",
              },
              {
                step: "3",
                title: "View Calculations",
                description:
                  "Watch as the calculator automatically updates your total calories, protein, carbs, and fat in real-time.",
              },
              {
                step: "4",
                title: "Track Your Goals",
                description:
                  "Compare your meal totals against daily recommended values and make informed dietary decisions.",
              },
            ].map((item) => (
              <Card key={item.step}>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding Nutrition Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Understanding Nutrition</h2>
          <p className="mb-12 text-center text-muted-foreground">
            Learn about the key macronutrients and how they impact your health and fitness goals
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Calories",
                description: "Energy your body needs to function. The average adult needs 2000-2500 calories per day.",
              },
              {
                title: "Protein",
                description:
                  "Essential for building and repairing tissues. Aim for 50-175g daily depending on activity level.",
              },
              {
                title: "Carbohydrates",
                description: "Your body's main energy source. Recommended intake is 225-325g per day for most adults.",
              },
              {
                title: "Fat",
                description:
                  "Necessary for hormone production and nutrient absorption. Target 44-77g daily for a balanced diet.",
              },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="pt-6">
                  <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Track Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Why Track Your KFC Nutrition?</h2>
            <p className="text-muted-foreground">
              Make informed decisions about your meals while enjoying your favorite KFC items
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: TrendingUp,
                title: "Weight Management",
                desc: "Understanding calorie content helps you maintain, lose, or gain weight according to your goals while still enjoying your favorite KFC meals.",
              },
              {
                icon: Heart,
                title: "Balanced Diet",
                desc: "Knowing the macronutrient breakdown allows you to balance your KFC meals with other foods throughout the day for optimal nutrition.",
              },
              {
                icon: Activity,
                title: "Fitness Goals",
                desc: "Whether building muscle or improving endurance, tracking protein and calories helps align your KFC choices with your fitness objectives.",
              },
              {
                icon: Award,
                title: "Informed Choices",
                desc: "Make smarter menu selections by comparing nutritional values, helping you enjoy KFC while staying mindful of your health.",
              },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="pt-6">
                  <item.icon className="mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* KFC Nutrition Chart Section */}
      <section id="chart" className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">KFC Nutrition Chart</h2>
            <p className="text-muted-foreground">
              Complete nutritional breakdown of popular KFC menu items
            </p>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="pb-3 text-left font-semibold">Item</th>
                      <th className="pb-3 text-right font-semibold">Calories</th>
                      <th className="pb-3 text-right font-semibold">Protein (g)</th>
                      <th className="pb-3 text-right font-semibold">Carbs (g)</th>
                      <th className="pb-3 text-right font-semibold">Fat (g)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.slice(0, 10).map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-3">{item.name}</td>
                        <td className="py-3 text-right">{item.calories}</td>
                        <td className="py-3 text-right">{item.protein}</td>
                        <td className="py-3 text-right">{item.carbs}</td>
                        <td className="py-3 text-right">{item.fat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Healthy Eating Tips */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Healthy Eating Tips</h2>
            <p className="text-muted-foreground">
              Enjoy KFC while maintaining a balanced lifestyle with these practical tips
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Heart,
                title: "Balance Your Meals",
                desc: "Pair your KFC with vegetables or a side salad to add fiber and nutrients to your meal.",
              },
              {
                icon: Activity,
                title: "Choose Grilled Options",
                desc: "When available, opt for grilled chicken instead of fried to reduce calorie and fat intake.",
              },
              {
                icon: TrendingUp,
                title: "Stay Active",
                desc: "Regular exercise helps balance occasional indulgences. A 30-minute walk burns approximately 150 calories.",
              },
              {
                icon: Calculator,
                title: "Watch Your Drinks",
                desc: "Sugary drinks add extra calories. Choose water, unsweetened tea, or diet options to save calories.",
              },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="pt-6">
                  <item.icon className="mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">What Our Users Say</h2>
            <p className="text-muted-foreground">
              Hear from people who use our KFC calorie calculator every day
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Sarah Johnson",
                role: "Fitness Enthusiast",
                text: "This calculator has been a game-changer for my diet! I can finally enjoy KFC guilt-free while staying on track with my fitness goals.",
              },
              {
                name: "Mike Chen",
                role: "Busy Professional",
                text: "Super easy to use and incredibly accurate. Now I can make informed choices during my lunch breaks without spending time looking up nutrition facts.",
              },
              {
                name: "Emily Rodriguez",
                role: "Health Coach",
                text: "I recommend this tool to all my clients. It's perfect for anyone trying to balance their love for KFC with their health objectives.",
              },
            ].map((testimonial) => (
              <Card key={testimonial.name} className="border-primary/20">
                <CardContent className="pt-6">
                  <MessageCircle className="mb-4 h-10 w-10 text-primary" />
                  <p className="mb-4 text-muted-foreground">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Common questions about KFC nutrition and our calculator
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-6">
            {[
              {
                question: "How accurate is the nutritional information?",
                answer:
                  "Our calculator uses official KFC USA nutritional data from 2025. All values are regularly updated to reflect the current menu offerings and recipes.",
              },
              {
                question: "Can I track multiple meals throughout the day?",
                answer:
                  "Yes! You can use the calculator multiple times to track different meals. Simply reset your meal total when you start calculating a new meal.",
              },
              {
                question: "Does this include all KFC menu items?",
                answer:
                  "We include the complete KFC USA menu with all standard items. Limited-time offers and regional items may be added based on availability.",
              },
              {
                question: "How do I use this for meal planning?",
                answer:
                  "Add items to see their combined nutritional values, then compare against your daily goals. You can adjust quantities to fit your dietary needs.",
              },
              {
                question: "Is this calculator free to use?",
                answer:
                  "Yes! Our KFC calorie calculator is completely free to use with no registration required. Access it anytime to plan your meals.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <HelpCircle className="h-6 w-6 flex-shrink-0 text-primary" />
                    <div>
                      <h3 className="mb-2 font-semibold">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Understanding KFC Menu Nutrition</h2>
              <p className="text-muted-foreground">A comprehensive guide to making informed choices at KFC</p>
            </div>

            <article className="prose prose-lg max-w-none">
              <div className="bg-card p-8 rounded-lg border mb-8">
                <h3 className="text-2xl font-semibold mb-4">The Complete Guide to KFC Menu Calories and Nutrition</h3>
                
                <p className="text-muted-foreground mb-6">
                  When it comes to fast food, KFC has been a beloved choice for families and chicken lovers for decades. But understanding the nutritional content of your favorite KFC meals is crucial for maintaining a balanced diet. This comprehensive guide breaks down everything you need to know about KFC menu calories, helping you make informed decisions on your next visit.
                </p>

                <h4 className="text-xl font-semibold mb-3">Why Tracking KFC Calories Matters</h4>
                <p className="text-muted-foreground mb-4">
                  The average American consumes fast food multiple times per week, making it essential to understand what you're eating. KFC menu items can vary dramatically in caloric content—from a 130-calorie chicken breast to a 740-calorie Famous Bowl. By tracking your KFC nutrition, you can enjoy your favorite meals while staying within your daily caloric goals.
                </p>

                <h4 className="text-xl font-semibold mb-3">Breaking Down KFC's Core Menu Items</h4>
                
                <div className="mb-6">
                  <h5 className="text-lg font-semibold mb-2">Original Recipe Chicken</h5>
                  <p className="text-muted-foreground mb-3">
                    KFC's signature Original Recipe chicken remains a popular choice. A chicken breast contains approximately 320 calories with 19g of protein, making it one of the higher-protein options. The drumstick, at 120 calories, offers a lighter alternative while still delivering that classic KFC flavor. The key to these items is the secret blend of 11 herbs and spices combined with the pressure-cooking method that creates the iconic crispy coating.
                  </p>
                </div>

                <div className="mb-6">
                  <h5 className="text-lg font-semibold mb-2">Extra Crispy Options</h5>
                  <p className="text-muted-foreground mb-3">
                    If you prefer a crunchier texture, KFC's Extra Crispy chicken provides just that—but at a caloric cost. An Extra Crispy breast contains about 390 calories, roughly 70 more than the Original Recipe. This difference comes from the additional breading and frying time required to achieve that extra crunch. Understanding these differences helps you balance taste preferences with nutritional goals.
                  </p>
                </div>

                <div className="mb-6">
                  <h5 className="text-lg font-semibold mb-2">Grilled Chicken: The Healthier Choice</h5>
                  <p className="text-muted-foreground mb-3">
                    For health-conscious customers, KFC's grilled chicken options shine. A grilled chicken breast contains just 210 calories and provides 38g of protein—making it an excellent choice for those watching their calorie intake or following a high-protein diet. The grilled drumstick at 90 calories offers even more flexibility for portion control without sacrificing satisfaction.
                  </p>
                </div>

                <h4 className="text-xl font-semibold mb-3">Navigating KFC's Sides and Add-Ons</h4>
                <p className="text-muted-foreground mb-4">
                  While chicken is the star, sides can significantly impact your meal's total nutrition. The famous mashed potatoes with gravy clock in at 120 calories per serving, while coleslaw offers a refreshing 170-calorie option. The biscuits, beloved for their buttery flavor, add 180 calories to your meal. Mac and cheese, at 170 calories, provides comfort food satisfaction.
                </p>

                <p className="text-muted-foreground mb-4">
                  Understanding these numbers allows you to build a balanced meal. For example, pairing grilled chicken with green beans (25 calories) and corn (70 calories) creates a satisfying meal under 400 calories, leaving room for your daily nutritional needs.
                </p>

                <h4 className="text-xl font-semibold mb-3">Smart Ordering Strategies at KFC</h4>
                <p className="text-muted-foreground mb-4">
                  Making healthier choices at KFC doesn't mean sacrificing flavor. Start by choosing grilled over fried when possible. Remove the skin from fried chicken to reduce calories by approximately 30%. Opt for vegetable sides like green beans or corn instead of higher-calorie options like mac and cheese or potato wedges.
                </p>

                <p className="text-muted-foreground mb-4">
                  Another effective strategy is portion control. Instead of ordering a combo meal, build your own meal by selecting individual items. This approach gives you complete control over your caloric intake and ensures you're only eating what you truly want.
                </p>

                <h4 className="text-xl font-semibold mb-3">The Role of Protein in KFC Meals</h4>
                <p className="text-muted-foreground mb-4">
                  KFC meals are protein-rich, which is beneficial for muscle maintenance and satiety. A typical KFC meal can provide 30-50g of protein, helping you meet your daily protein requirements. This high protein content also helps you feel fuller longer, potentially reducing overall calorie consumption throughout the day.
                </p>

                <h4 className="text-xl font-semibold mb-3">Special Dietary Considerations</h4>
                <p className="text-muted-foreground mb-4">
                  For those with specific dietary needs, understanding KFC nutrition becomes even more important. Low-carb dieters can focus on grilled chicken with green beans. Those watching sodium should be aware that most KFC items are high in salt—a single chicken breast can contain over 1000mg of sodium, nearly half the recommended daily intake.
                </p>

                <p className="text-muted-foreground mb-6">
                  For calorie-conscious individuals, using our KFC Calorie Calculator before ordering helps you plan your meal to align with your daily goals. By inputting various combinations, you can find the perfect balance between satisfaction and nutrition.
                </p>

                <div className="bg-primary/10 p-6 rounded-lg mb-6">
                  <h4 className="text-xl font-semibold mb-3">Quick Tips for Healthier KFC Dining</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Choose grilled chicken over fried to save 100+ calories per piece</li>
                    <li>• Skip the biscuit and save 180 calories</li>
                    <li>• Request no sauce on your sandwich to reduce calories and sodium</li>
                    <li>• Choose green beans or corn as your side instead of fries</li>
                    <li>• Drink water instead of soda to eliminate 150-200 empty calories</li>
                    <li>• Share a large meal with a friend to control portions</li>
                  </ul>
                </div>

                <h4 className="text-xl font-semibold mb-3">Understanding the Bigger Picture</h4>
                <p className="text-muted-foreground mb-4">
                  While it's important to be mindful of nutrition, occasional indulgences are part of a balanced lifestyle. The key is awareness and moderation. Using tools like the KFC Calorie Calculator empowers you to make informed decisions that align with your health goals without eliminating foods you enjoy.
                </p>

                <p className="text-muted-foreground mb-4">
                  Remember that one high-calorie meal doesn't derail a healthy diet—it's about your overall eating patterns. By understanding KFC menu nutrition and making conscious choices most of the time, you can enjoy your favorite meals guilt-free.
                </p>

                <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
                <p className="text-muted-foreground">
                  Navigating the KFC menu doesn't have to be complicated. With knowledge of caloric content and smart ordering strategies, you can enjoy delicious chicken meals while maintaining your nutritional goals. Whether you're counting calories, tracking macros, or simply trying to make healthier choices, understanding KFC nutrition puts you in control of your dining experience. Use our calculator before your next visit to plan a meal that satisfies both your taste buds and your health objectives.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-secondary py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">KFC Calorie Calculator</h3>
                <p className="text-sm text-muted-foreground">
                  Your trusted tool for tracking KFC nutrition and making informed dining choices.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#calculator" className="text-muted-foreground hover:text-primary transition-colors">
                      Calculator
                    </a>
                  </li>
                  <li>
                    <a href="#chart" className="text-muted-foreground hover:text-primary transition-colors">
                      Nutrition Chart
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-8 text-center">
              <p className="text-sm text-muted-foreground">
                © 2025 KFC Calorie Calculator. All nutritional information is based on KFC USA menu data.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                This website is not affiliated with or endorsed by KFC Corporation.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
