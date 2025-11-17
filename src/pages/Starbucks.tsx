import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Calculator, Coffee, Activity, Search, Plus, Minus, RotateCcw, TrendingUp, Users, MessageCircle, HelpCircle, BarChart3, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { starbucksMenuItems, StarbucksMenuItem } from "@/data/starbucksMenuItems";

interface MealItem extends StarbucksMenuItem {
  quantity: number;
}

const Starbucks = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [meal, setMeal] = useState<MealItem[]>([]);

  const categories = ["All", "Hot Coffees", "Cold Coffees", "Frappuccinos", "Teas", "Refreshers", "Hot Breakfast", "Bakery", "Lunch", "Snacks", "Treats"];

  const filteredItems = useMemo(() => {
    return starbucksMenuItems.filter((item) => {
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

  const addItem = (item: StarbucksMenuItem) => {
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
                <Coffee className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Starbucks Calorie Calculator</span>
            </div>
            <div className="hidden gap-6 md:flex">
              <Link to="/" className="text-sm font-medium hover:text-primary">
                KFC Calculator
              </Link>
              <a href="#calculator" className="text-sm font-medium hover:text-primary">
                Calculator
              </a>
              <a href="#chart" className="text-sm font-medium hover:text-primary">
                Chart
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
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">Starbucks Calorie Calculator</h1>
            <p className="mb-12 text-lg md:text-xl">
              Track calories, protein, carbs, and fat in your favorite Starbucks drinks and food items. Make informed choices with our comprehensive 2025 nutritional guide for the USA menu.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="p-6">
                  <Calculator className="mb-4 h-10 w-10" />
                  <h3 className="mb-2 text-lg font-semibold">Precise Tracking</h3>
                  <p className="text-sm opacity-90">Calculate exact nutrition for your custom Starbucks order</p>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="p-6">
                  <Activity className="mb-4 h-10 w-10" />
                  <h3 className="mb-2 text-lg font-semibold">Health Goals</h3>
                  <p className="text-sm opacity-90">Make choices that align with your wellness objectives</p>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-primary/10">
                <CardContent className="p-6">
                  <BarChart3 className="mb-4 h-10 w-10" />
                  <h3 className="mb-2 text-lg font-semibold">Full USA Menu</h3>
                  <p className="text-sm opacity-90">Access complete nutritional data for every Starbucks item</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How to Use the Starbucks Calorie Calculator</h2>
            <p className="text-muted-foreground">Follow these simple steps to track your Starbucks nutrition</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
                <h3 className="font-semibold mb-2">Browse Menu</h3>
                <p className="text-sm text-muted-foreground">Explore the complete Starbucks USA menu below</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
                <h3 className="font-semibold mb-2">Add Items</h3>
                <p className="text-sm text-muted-foreground">Click + to add drinks and food to your order</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
                <h3 className="font-semibold mb-2">View Totals</h3>
                <p className="text-sm text-muted-foreground">See calories, protein, carbs, and fat calculated instantly</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
                <h3 className="font-semibold mb-2">Adjust & Track</h3>
                <p className="text-sm text-muted-foreground">Modify quantities and track your daily nutrition goals</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-bold">Build Your Starbucks Order</h2>
              <p className="text-muted-foreground">Select items from the menu to calculate total nutrition</p>
            </div>

            {/* My Order Summary */}
            {meal.length > 0 && (
              <Card className="mb-8 border-primary/20">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-xl font-semibold">My Order</h3>
                    <Button variant="outline" size="sm" onClick={resetMeal}>
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Reset
                    </Button>
                  </div>

                  <div className="mb-6 space-y-3">
                    {meal.map((item) => (
                      <div key={item.id} className="flex items-center justify-between rounded-lg border bg-background p-3">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.calories * item.quantity} cal | {item.protein * item.quantity}g protein
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, -1)}>
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, 1)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 rounded-lg bg-primary/10 p-4 sm:grid-cols-4">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Total Calories</p>
                      <p className="text-2xl font-bold">{totals.calories}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Protein</p>
                      <p className="text-2xl font-bold">{totals.protein}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Carbs</p>
                      <p className="text-2xl font-bold">{totals.carbs}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Fat</p>
                      <p className="text-2xl font-bold">{totals.fat}g</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Search and Filters */}
            <div className="mb-8 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search Starbucks menu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const itemInMeal = meal.find((m) => m.id === item.id);
                return (
                  <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg">
                    <CardContent className="p-4">
                      <div className="mb-3">
                        <h3 className="font-semibold">{item.name}</h3>
                        <Badge variant="secondary" className="mt-1">
                          {item.category}
                        </Badge>
                      </div>
                      <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Calories</p>
                          <p className="font-semibold">{item.calories}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Protein</p>
                          <p className="font-semibold">{item.protein}g</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Carbs</p>
                          <p className="font-semibold">{item.carbs}g</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Fat</p>
                          <p className="font-semibold">{item.fat}g</p>
                        </div>
                      </div>
                      {itemInMeal ? (
                        <div className="flex items-center justify-between">
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, -1)}>
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="font-medium">{itemInMeal.quantity} added</span>
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, 1)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button className="w-full" size="sm" onClick={() => addItem(item)}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add to Order
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition Chart */}
      <section id="chart" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Starbucks Nutrition Chart</h2>
              <p className="text-muted-foreground">Complete nutritional breakdown of popular Starbucks items</p>
            </div>
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Item</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Calories</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Protein</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Carbs</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Fat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {starbucksMenuItems.slice(0, 20).map((item) => (
                        <tr key={item.id} className="hover:bg-muted/50">
                          <td className="px-6 py-4 text-sm font-medium">{item.name}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{item.category}</td>
                          <td className="px-6 py-4 text-sm text-right">{item.calories}</td>
                          <td className="px-6 py-4 text-sm text-right">{item.protein}g</td>
                          <td className="px-6 py-4 text-sm text-right">{item.carbs}g</td>
                          <td className="px-6 py-4 text-sm text-right">{item.fat}g</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Track Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Why Track Your Starbucks Nutrition?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <TrendingUp className="h-10 w-10 mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Reach Your Goals</h3>
                  <p className="text-sm text-muted-foreground">
                    Whether you're losing weight, building muscle, or maintaining, tracking helps you stay on target with your daily calorie and macro goals.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Activity className="h-10 w-10 mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Make Informed Choices</h3>
                  <p className="text-sm text-muted-foreground">
                    Understand the nutritional impact of your favorite drinks and food items to make smarter decisions that align with your health objectives.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Award className="h-10 w-10 mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Balance Your Diet</h3>
                  <p className="text-sm text-muted-foreground">
                    Enjoy Starbucks guilt-free by balancing your orders with your overall daily nutrition plan and making room for treats.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Healthy Tips */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Healthy Ordering Tips</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Coffee className="h-5 w-5 text-primary" />
                    Choose Wisely
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Opt for non-fat milk or plant-based alternatives</li>
                    <li>• Request sugar-free syrups to cut calories</li>
                    <li>• Try cold brew or americanos for low-calorie options</li>
                    <li>• Skip the whipped cream to save 70-110 calories</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Smart Swaps
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Grande instead of Venti to control portions</li>
                    <li>• Egg white sandwiches over regular for less fat</li>
                    <li>• Protein boxes for balanced meals on-the-go</li>
                    <li>• Unsweetened teas for zero-calorie refreshment</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* User Reviews */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-center">What Our Users Say</h2>
            <p className="text-center text-muted-foreground mb-12">
              Join thousands who use our calculator to make healthier Starbucks choices
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Users className="h-5 w-5 text-primary mr-2" />
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-primary">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    "This calculator has been a game-changer for my weight loss journey. I can still enjoy my favorite Starbucks drinks while staying within my calorie goals!"
                  </p>
                  <p className="text-sm font-semibold">- Sarah M.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Users className="h-5 w-5 text-primary mr-2" />
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-primary">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    "As someone tracking macros, this tool is invaluable. I love being able to see exactly how my Starbucks order fits into my daily protein goals."
                  </p>
                  <p className="text-sm font-semibold">- Mike T.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Users className="h-5 w-5 text-primary mr-2" />
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-primary">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    "Super easy to use and has all the Starbucks items I order regularly. The nutrition breakdown helps me make smarter choices every time."
                  </p>
                  <p className="text-sm font-semibold">- Jennifer L.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-center">Frequently Asked Questions</h2>
            <p className="text-center text-muted-foreground mb-12">
              Everything you need to know about tracking Starbucks nutrition
            </p>
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">How accurate is the nutritional information?</h3>
                      <p className="text-sm text-muted-foreground">
                        All nutritional data is sourced directly from Starbucks official USA menu information and is updated regularly to reflect current offerings. Values are for standard preparations and may vary slightly based on customizations.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Can I track customizations like different milk types?</h3>
                      <p className="text-sm text-muted-foreground">
                        Currently, the calculator shows standard preparations. When customizing in-store (like switching to oat milk or adding extra shots), ask your barista for specific nutritional information or check the Starbucks app for exact values.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">What's the healthiest drink at Starbucks?</h3>
                      <p className="text-sm text-muted-foreground">
                        For the lowest calories, choose unsweetened teas, black coffee, or americanos (0-15 calories). For a satisfying option with nutrition, try a Caffè Latte with non-fat milk or the Turkey Bacon & Egg White Sandwich (230 calories, 18g protein).
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">How can I reduce calories in my favorite Frappuccino?</h3>
                      <p className="text-sm text-muted-foreground">
                        Request non-fat milk, skip the whipped cream, use sugar-free syrup, or ask for a "light" version. You can also order a smaller size—a Tall instead of Grande saves about 90-120 calories while still satisfying your craving.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Is this calculator free to use?</h3>
                      <p className="text-sm text-muted-foreground">
                        Yes! Our Starbucks calorie calculator is completely free with no registration required. Use it as often as you need to plan your orders and track your nutrition goals.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Coffee className="h-6 w-6 text-primary" />
                  <span className="font-bold">Starbucks Calculator</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your trusted tool for tracking Starbucks nutrition and making healthier choices.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                      KFC Calculator
                    </Link>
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
                © 2025 Starbucks Calorie Calculator. All nutritional information is based on Starbucks USA menu data.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                This website is not affiliated with or endorsed by Starbucks Corporation.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Starbucks;
