import { type ChildrenProps } from '../../types/common.types';
import { CONTAINER_CLASSES } from '../../constants/styles.constant';
import { cn } from '../../utils/cn.util';

export const Container = ({ children }: ChildrenProps) => {
  return (
    <div className={cn(CONTAINER_CLASSES)}>
      {children}
    </div>
  );
};

