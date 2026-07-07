import { useMemo } from 'react';

function useProgress(modules) {
  return useMemo(() => {
    const total = modules.length;
    const completed = modules.filter((module) => module.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    const categories = modules.reduce((accumulator, module) => {
      accumulator[module.category] = accumulator[module.category] || { total: 0, completed: 0 };
      accumulator[module.category].total += 1;
      if (module.completed) {
        accumulator[module.category].completed += 1;
      }
      return accumulator;
    }, {});

    return {
      total,
      completed,
      percentage,
      categories,
    };
  }, [modules]);
}

export default useProgress;
