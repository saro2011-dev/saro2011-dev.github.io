export type SkillGroup = {
  id: string;
  title: string;
  items: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [{"id": "sec", "title": "Security", "items": [{"name": "Computer Networks", "level": 85}, {"name": "Linux", "level": 85}, {"name": "CEH / Ethical Hacking", "level": 80}, {"name": "Software Security", "level": 75}]}, {"id": "ai", "title": "AI Engineering", "items": [{"name": "Machine Learning", "level": 80}, {"name": "Python", "level": 82}, {"name": "Data Analysis", "level": 70}, {"name": "AI-assisted Development", "level": 85}]}, {"id": "web", "title": "Web", "items": [{"name": "HTML / CSS / Bootstrap", "level": 80}, {"name": "JavaScript", "level": 72}, {"name": "PHP / Laravel", "level": 70}, {"name": "Django / Node.js", "level": 65}]}];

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
