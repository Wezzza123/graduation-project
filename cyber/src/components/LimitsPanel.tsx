import { Progress } from "@/components/ui/progress";

interface Limit {
  category: string;
  value: number;
  max: number;
}

const limits: Limit[] = [
  { category: "Food & Drinks", value: 450, max: 1000 },
  { category: "Shopping", value: 250, max: 1000 },
  { category: "Transportation", value: 650, max: 1000 },
  { category: "Housing", value: 800, max: 1000 },
  { category: "Vehicle", value: 350, max: 1000 },
];

const LimitsPanel = () => {
  return (
    <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
      <h3 className="text-xl font-bold mb-6 text-foreground">Your Limits</h3>
      <div className="space-y-5">
        {limits.map((limit) => (
          <div key={limit.category}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                {limit.category}
              </span>
              <span className="text-sm font-semibold text-foreground">
                ${limit.value}/${limit.max}
              </span>
            </div>
            <Progress 
              value={(limit.value / limit.max) * 100} 
              className="h-2 bg-secondary"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LimitsPanel;
