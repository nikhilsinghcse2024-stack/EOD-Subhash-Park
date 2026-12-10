export type GroupType =
  | 'Family with kids'
  | 'Friends'
  | 'Couple'
  | 'School or group'
  | 'Solo';

export type KidsAgeBand = 'None / Not applicable' | 'Toddlers (2–5)' | 'Kids (6–12)' | 'Teens (13+)';

export type StayDuration = '1 hour' | '2 hours' | 'Half day';

export type ParkInterest = 'Boating' | 'Play area' | 'Food' | 'Photos' | 'Quiet time';

export interface PlannerInput {
  groupType: GroupType;
  kidsAgeBand: KidsAgeBand;
  duration: StayDuration;
  interests: ParkInterest[];
}

export interface ItineraryBlock {
  timeRange: string;
  title: string;
  activity: string;
  tip: string;
}

export interface VisitPlan {
  headline: string;
  bestTimeNote: string;
  blocks: ItineraryBlock[];
  checklist: string[];
  disclaimer: string;
  source: 'local' | 'enhanced';
}

const DEFAULT_CHECKLIST = [
  'Refillable water bottles',
  'Sun cap & sunglasses',
  'Sunscreen for sunny stretches',
  'Wet wipes or tissues for kids & snacks',
  'Small cash & UPI for counter tickets & refreshments',
];

export function generateLocalPlan(input: PlannerInput): VisitPlan {
  const interests =
    input.interests.length > 0 ? input.interests : (['Boating', 'Food'] as ParkInterest[]);

  // Start at 4:00 PM for 2h / 1h or 2:30 PM for Half day so everything stays well inside 11:00 AM - 8:00 PM
  const startMinutes = input.duration === 'Half day' ? 14 * 60 + 30 : 16 * 60;
  const totalMinutes =
    input.duration === '1 hour' ? 60 : input.duration === '2 hours' ? 120 : 210;

  const formatTime = (minsFromMidnight: number) => {
    const h24 = Math.floor(minsFromMidnight / 60);
    const m = minsFromMidnight % 60;
    const period = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
    return `${h12}:${String(m).padStart(2, '0')} ${period}`;
  };

  const blocks: ItineraryBlock[] = [];
  let cursor = startMinutes;

  const addBlock = (durationMins: number, title: string, activity: string, tip: string) => {
    const end = Math.min(cursor + durationMins, 19 * 60 + 45);
    blocks.push({
      timeRange: `${formatTime(cursor)} – ${formatTime(end)}`,
      title,
      activity,
      tip,
    });
    cursor = end;
  };

  // Arrival block
  addBlock(
    15,
    'Arrive & Settle In',
    `Enter from Panchkuian, Civil Lines and pick up your entry tickets at the counter (${
      input.groupType === 'School or group'
        ? 'confirm group headcount with staff'
        : 'keep small change or UPI handy'
    }).`,
    'Take a unhurried first stroll along the shaded stone paths to get your bearings.'
  );

  const remaining = totalMinutes - 15;
  const chosenActivities: Array<{ title: string; activity: string; tip: string; weight: number }> = [];

  if (interests.includes('Boating')) {
    chosenActivities.push({
      title: 'Boating on the Pond',
      activity:
        'Head to the boating counter inside the park for a relaxing round on the water surrounded by greenery.',
      tip: 'Confirm boating ticket rates and session duration at the counter before boarding.',
      weight: 2,
    });
  }

  if (interests.includes('Play area') || input.groupType === 'Family with kids') {
    const ageNote =
      input.kidsAgeBand === 'Toddlers (2–5)'
        ? 'Stick to gentle swings and shaded grass patches with close adult supervision.'
        : input.kidsAgeBand === 'Kids (6–12)'
          ? 'Give kids plenty of time on the slides and swings while parents relax on nearby benches.'
          : 'Great open space for younger visitors in your group to stretch and play.';
    chosenActivities.push({
      title: 'Children’s Play Area',
      activity: ageNote,
      tip: 'Children should stay accompanied by an adult; keep water bottles close by.',
      weight: 2,
    });
  }

  if (interests.includes('Photos') || interests.includes('Quiet time')) {
    chosenActivities.push({
      title: 'Gardens & Shaded Walk',
      activity:
        input.interests.includes('Photos')
          ? 'Walk the manicured garden borders and flower-lined pathways for natural-light family photos.'
          : 'Find a quiet bench under the mature canopy trees to read, chat, or simply enjoy the greenery.',
      tip: 'Please stay on paved walkways to keep the flower beds looking fresh.',
      weight: 1.5,
    });
  }

  if (interests.includes('Food') || input.duration !== '1 hour') {
    chosenActivities.push({
      title: 'Refreshments at the Food Corner',
      activity:
        'Pause at the park food corner for light snacks and cold drinks — visitors mention reasonable prices.',
      tip: 'Drop cups and wrappers in nearby bins so the lawns stay spotless.',
      weight: 1.5,
    });
  }

  if (chosenActivities.length === 0) {
    chosenActivities.push({
      title: 'Garden Stroll & Lawn Time',
      activity: 'Enjoy the fresh greenery, tidy walkways, and relaxed pace of the park.',
      tip: 'Look out for shaded benches near the central lawns.',
      weight: 1,
    });
  }

  const totalWeight = chosenActivities.reduce((sum, item) => sum + item.weight, 0);
  chosenActivities.forEach((item, idx) => {
    const isLast = idx === chosenActivities.length - 1;
    const slice = isLast
      ? Math.max(15, startMinutes + totalMinutes - cursor)
      : Math.max(20, Math.round((remaining * item.weight) / totalWeight / 5) * 5);
    addBlock(slice, item.title, item.activity, item.tip);
  });

  const checklist = [...DEFAULT_CHECKLIST];
  if (input.groupType === 'Family with kids' || input.kidsAgeBand !== 'None / Not applicable') {
    checklist.push('Extra set of light clothes or hand towel for kids');
  }
  if (input.groupType === 'School or group') {
    checklist.push('Group attendance sheet & coordinator contact number');
  }

  return {
    headline: `${input.duration} ${input.groupType} plan at EOD Subhash Park`,
    bestTimeNote:
      'Best time suggestion: Late afternoon (around 4:00 PM – 6:30 PM) usually brings softer sunlight and a cooler breeze for walking, play, and boating.',
    blocks,
    checklist,
    disclaimer: 'Prices and ride availability should be confirmed with the park.',
    source: 'local',
  };
}

export async function buildVisitPlan(input: PlannerInput): Promise<VisitPlan> {
  const localPlan = generateLocalPlan(input);

  // Brief natural pacing (~850ms) paired with optional server enhancement and silent fallback
  const minDelay = new Promise((resolve) => setTimeout(resolve, 850));

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3200);

    const [response] = await Promise.all([
      fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        signal: controller.signal,
      }),
      minDelay,
    ]);
    clearTimeout(timeoutId);

    if (!response.ok) {
      return localPlan;
    }

    const data = (await response.json()) as Partial<VisitPlan>;
    if (
      data &&
      typeof data.headline === 'string' &&
      Array.isArray(data.blocks) &&
      data.blocks.length > 0
    ) {
      return {
        headline: data.headline,
        bestTimeNote: data.bestTimeNote || localPlan.bestTimeNote,
        blocks: data.blocks,
        checklist:
          Array.isArray(data.checklist) && data.checklist.length > 0
            ? data.checklist
            : localPlan.checklist,
        disclaimer: 'Prices and ride availability should be confirmed with the park.',
        source: 'enhanced',
      };
    }
    return localPlan;
  } catch {
    await minDelay;
    return localPlan;
  }
}

export function formatPlanForWhatsApp(plan: VisitPlan): string {
  const lines = [
    `Hi! Here is my visit plan for EOD Subhash Park:`,
    `*${plan.headline}*`,
    '',
    ...plan.blocks.map((b) => `• ${b.timeRange} — ${b.title}: ${b.activity}`),
    '',
    plan.bestTimeNote,
    `Note: ${plan.disclaimer}`,
  ];
  return lines.join('\n');
}
