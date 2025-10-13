import heapq
from collections import deque
import json

class MacroBuddyDSA:
    def __init__(self):
        # HashMaps
        self.users = {}  # username -> password
        with open("menu.json") as f:
            self.menu = json.load(f)

        # Lists
        self.daily_meals = []

        # Queue/Stack
        self.daily_streaks = deque(maxlen=7)

    # ---------- LOGIN SYSTEM (HashMap) ---------- #
    def register(self, username, password):
        if username in self.users:
            return "User exists"
        self.users[username] = password
        return "Registration successful"

    def login(self, username, password):
        if self.users.get(username) == password:
            return "Login successful"
        return "Invalid credentials"

    # ---------- MEAL LOGGING (Array/List + HashMap) ---------- #
    def log_meal(self, food, grams):
        if food not in self.menu:
            return "Food not found"
        macros = {
            "protein": self.menu[food]["protein"] * grams / 100,
            "carbs": self.menu[food]["carbs"] * grams / 100,
            "fat": self.menu[food]["fat"] * grams / 100
        }
        self.daily_meals.append({"food": food, "grams": grams, "macros": macros})
        return f"{food} logged successfully"

    def total_macros(self):
        total = {"protein": 0, "carbs": 0, "fat": 0}
        for meal in self.daily_meals:
            for k in total:
                total[k] += meal["macros"][k]
        return total

    # ---------- SUGGESTIONS (Priority Queue / Max Heap) ---------- #
    def suggest_foods(self, target_macros):
        total = self.total_macros()
        missing = {k: max(target_macros[k] - total[k], 0) for k in total}

        suggestions = []
        for macro, diff in missing.items():
            if diff > 0:
                heap = [(-self.menu[f][macro], f) for f in self.menu]
                heapq.heapify(heap)
                best_food = heapq.heappop(heap)[1]
                suggestions.append(best_food)
        return list(set(suggestions)) if suggestions else ["You're balanced!"]

    # ---------- STREAKS (Queue / Stack) ---------- #
    def add_daily_score(self, score):
        self.daily_streaks.append(score)

    def current_streak(self):
        return list(self.daily_streaks)
