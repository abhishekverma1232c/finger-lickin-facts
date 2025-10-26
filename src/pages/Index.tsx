import { useState, useMemo } from "react";
import { Calculator, Heart, Activity, Search, Plus, Minus, RotateCcw } from "lucide-react";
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
              <a href="#calculator" className="text-sm font-medium hover:text-primary">
                Calculator
              </a>
              <a href="#chart" className="text-sm font-medium hover:text-primary">
                Chart
              </a>
              <a href="#blog" className="text-sm font-medium hover:text-primary">
                Blog
              </a>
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
                      <Button onClick={() => addItem(item)} className="w-full" size="sm">
                        <Plus className="mr-1 h-4 w-4" />
                        Add to Meal
                      </Button>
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

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <h3 className="mb-4 text-2xl font-bold">Why Track Your KFC Nutrition?</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "Weight Management",
                      desc: "Understanding calorie content helps you maintain, lose, or gain weight according to your goals while still enjoying your favorite KFC meals.",
                    },
                    {
                      title: "Balanced Diet",
                      desc: "Knowing the macronutrient breakdown allows you to balance your KFC meals with other foods throughout the day for optimal nutrition.",
                    },
                    {
                      title: "Fitness Goals",
                      desc: "Whether building muscle or improving endurance, tracking protein and calories helps align your KFC choices with your fitness objectives.",
                    },
                    {
                      title: "Informed Choices",
                      desc: "Make smarter menu selections by comparing nutritional values, helping you enjoy KFC while staying mindful of your health.",
                    },
                  ].map((item) => (
                    <div key={item.title}>
                      <h4 className="mb-1 font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <h3 className="mb-4 text-2xl font-bold">Healthy Eating Tips</h3>
                <p className="mb-4 text-muted-foreground">
                  Enjoy KFC while maintaining a balanced lifestyle with these practical tips
                </p>
                <div className="space-y-4">
                  {[
                    {
                      title: "Balance Your Meals",
                      desc: "Pair your KFC with vegetables or a side salad to add fiber and nutrients to your meal.",
                    },
                    {
                      title: "Choose Grilled Options",
                      desc: "When available, opt for grilled chicken instead of fried to reduce calorie and fat intake.",
                    },
                    {
                      title: "Stay Active",
                      desc: "Regular exercise helps balance occasional indulgences. A 30-minute walk burns approximately 150 calories.",
                    },
                    {
                      title: "Watch Your Drinks",
                      desc: "Sugary drinks add extra calories. Choose water, unsweetened tea, or diet options to save calories.",
                    },
                  ].map((item) => (
                    <div key={item.title}>
                      <h4 className="mb-1 font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-secondary py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 KFC Calorie Calculator. All nutritional information is based on KFC USA menu data.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
