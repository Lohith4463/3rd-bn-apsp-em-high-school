import { useEffect, useState } from 'react';
import { getSchoolContent, subscribeToSchoolContent } from '../contentStore';

export default function useSchoolContent() {
  const [content, setContent] = useState(getSchoolContent);

  useEffect(() => {
    return subscribeToSchoolContent(() => setContent(getSchoolContent()));
  }, []);

  return content;
}
