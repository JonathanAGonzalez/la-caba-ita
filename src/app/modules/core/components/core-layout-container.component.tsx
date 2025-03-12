import { Children } from '../types/children.type';

export const CoreLayoutContainer = ({ children }: Children) => {
  return <div className='max-w-7xl mx-auto'>{children}</div>;
};
