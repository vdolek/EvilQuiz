import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function HomePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="font-heading text-2xl font-semibold md:text-3xl">Ahoj světe!</h1>
        </CardTitle>
        <CardDescription>EvilQuiz je zatím prázdný. Brzy tu budou testové otázky.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Všechna data zůstávají jen v tomto prohlížeči a aplikace funguje i offline.
      </CardContent>
    </Card>
  );
}
