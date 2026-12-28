export const skillGroups = [{"id": "sec", "title": "امنیت", "items": [{"name": "شبکه", "level": 85}, {"name": "Linux", "level": 85}, {"name": "هک قانونمند (CEH)", "level": 80}, {"name": "امنیت نرم‌افزار", "level": 75}]}, {"id": "ai", "title": "مهندسی هوش مصنوعی", "items": [{"name": "یادگیری ماشین", "level": 80}, {"name": "Python", "level": 82}, {"name": "تحلیل داده", "level": 70}, {"name": "توسعه با هوش مصنوعی", "level": 85}]}, {"id": "web", "title": "وب", "items": [{"name": "HTML / CSS / Bootstrap", "level": 80}, {"name": "JavaScript", "level": 72}, {"name": "PHP / Laravel", "level": 70}, {"name": "Django / Node.js", "level": 65}]}];

export const sampleCode = `def mean(values: list[float]) -> float:
    return sum(values) / len(values)


def variance(values: list[float]) -> float:
    m = mean(values)
    return sum((x - m) ** 2 for x in values) / len(values)


class Engineer:
    def __init__(self, name: str, focus: str) -> None:
        self.name = name
        self.focus = focus

    def studying(self) -> str:
        return f"{self.name} works on {self.focus}"`;
