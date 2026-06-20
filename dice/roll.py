import random

def roll_dice():
    """Simulates rolling a 6-sided die."""
    return random.randint(1, 6)

if __name__ == "__main__":
    result = roll_dice()
    print(f"You rolled a {result}!")
