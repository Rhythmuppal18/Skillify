import frontendBadge from '../assets/frontend-badge.svg';
import dbmsBadge from '../assets/dbms-badge.svg';
import javaBadge from '../assets/java-badge.svg';
import cprogBadge from '../assets/cprog-badge.svg';
import osBadge from '../assets/os-badge.svg';

/**
 * Array of subject visual assets rendered via .map() across Home, Quiz Arena, and About cards.
 */
export const SUBJECT_IMAGES = [
  {
    key: 'frontend',
    image: frontendBadge,
    alt: 'Frontend Engineering module badge'
  },
  {
    key: 'dbms',
    image: dbmsBadge,
    alt: 'DBMS and SQL relational schema badge'
  },
  {
    key: 'java',
    image: javaBadge,
    alt: 'Java OOP module badge'
  },
  {
    key: 'cprog',
    image: cprogBadge,
    alt: 'C Programming pointers and memory badge'
  },
  {
    key: 'os',
    image: osBadge,
    alt: 'Operating Systems kernel and CPU scheduling badge'
  }
];

export const SUBJECT_IMAGE_MAP = Object.fromEntries(SUBJECT_IMAGES.map((item) => [item.key, item]));
