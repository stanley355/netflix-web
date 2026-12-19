type HoursAndMinutes = {
  hours?: number;
  minutes: number;
};
export const minuteToHour = (totalMinutes: number): HoursAndMinutes => {
  if (totalMinutes <= 0) {
    throw new RangeError("Minutes must be a positive number");
  }

  if (totalMinutes <= 60) {
    return { minutes: 60 };
  }

  return {
    hours: Math.floor(totalMinutes / 60),
    minutes: totalMinutes % 60,
  };
};
