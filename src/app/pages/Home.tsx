import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, CalendarDays, GraduationCap, Users, Heart, Target, BookOpen, Award, School, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { updates } from '../updates';

const photos = [
  ['/OurJourney.webp', 'Students and teachers gathered in the park'],
  ['/OurMemories.webp', 'A student painting a colourful mural'],
  ['/Timeline.webp', 'The group outside Protsahan in Gejha Village'],
];

function PhotoGallery() {
  const [index, select] = useState(0);
  return (
    <div className="photos" role="region" aria-label="Photos from Protsahan">
      <svg className="rays" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M14 41 Q11 23 16 6 M34 49 L59 16 M47 68 L75 57" stroke="#f6ad24" strokeWidth="7" fill="none" strokeLinecap="round"/>
      </svg>
      <div className="frame" aria-live="polite">
        <img src={photos[index][0]} alt={photos[index][1]} />
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => select((index + photos.length - 1) % photos.length)}><ChevronLeft/></button>
          <button aria-label="Next photo" onClick={() => select((index + 1) % photos.length)}><ChevronRight/></button>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Free Education',
      description: 'Quality education at no cost for children from low and middle-income families',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Mentorship',
      description: 'Dedicated teachers providing personalized guidance and support',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Career Guidance',
      description: 'Helping students navigate their path to successful careers',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Life Skills',
      description: 'Building confidence and self-reliance alongside academic excellence',
    },
  ];

  const stats = [
    { number: '10+', label: 'Years of Service' },
    { number: '300+', label: 'Families Impacted' },
    { number: '100+', label: 'Students Enrolled' },
    { number: '20+', label: 'College Students' },
  ];

  const testimonials = [
    {
      name: 'Nitish Haldar',
      role: 'College Student',
      text: 'Protsahan changed my life. From not knowing alphabets to now pursuing my graduation at Delhi University, this journey has been transformative.',
    },
    {
      name: 'Neha',
      role: 'Class 12 Student',
      text: 'The teachers here believe in us. They give us hope and confidence to dream big despite our circumstances.',
    },
    {
      name: 'Pawan',
      role: 'Corporate',
      text: 'Thanks to Protsahan, I am now interning at an online EdTech company. The education and values I received here made this possible.',
    },
  ];

  const icons = [CalendarDays, Users, School, GraduationCap];
  return (
    <div className="home">
      <section className="intro">
        <div className="wrap hero">
          <div>
            <p className="kicker"><MapPin size={17}/> Gejha Village, Noida</p>
            <h1>Every child<br/>deserves an<br/><em>education.
              <svg viewBox="0 0 380 22" preserveAspectRatio="none" aria-hidden="true">
                <path fill="#ffbf36" d="M2 17Q155 -11 377 12Q386 14 372 17Q197 7 13 22Z"/>
              </svg>
            </em></h1>
            <p className="summary">Since 2013, Protsahan has provided free classes, mentorship and career guidance to children in Gejha Village.</p>
            <div className="actions">
              <Link className="action" to="/about">Our Story <ArrowRight size={18}/></Link>
              <Link className="action secondary" to="/students">Meet Our Students</Link>
            </div>
          </div>
          <PhotoGallery/>
        </div>
      </section>
      <section className="impact" aria-label="Our impact">
        <div className="wrap">
          {stats.map(({ number, label }, i) => {
            const Icon = icons[i];
            return <div key={label}><Icon strokeWidth={1.6}/><div><b>{number}</b>{label}</div></div>;
          })}
        </div>
      </section>
      <section className="wrap block-space" id="updates">
        <div className="heading-row">
          <h2>Recent Updates</h2>
          <Link to="/timeline">View Timeline <ArrowRight size={17}/></Link>
        </div>
        <div className="news">
          {updates.slice(0, 3).map(item =>
            <Link to={item.link} key={item.title}>
              <img loading="lazy" src={item.image} alt=""/>
              <div><small>{item.date}</small><h3>{item.title}</h3></div>
              <ArrowUpRight size={18}/>
            </Link>
          )}
        </div>
      </section>
      <section className="offer">
        <div className="wrap block-space">
          <h2>How we support students</h2>
          <div className="programs">
            {features.map(feature =>
              <div key={feature.title}>{feature.icon}<h3>{feature.title}</h3><p>{feature.description}</p></div>
            )}
          </div>
        </div>
      </section>
      <section className="wrap block-space">
        <div className="heading-row"><h2>Student voices</h2><Link to="/students">Meet Our Students <ArrowRight size={17}/></Link></div>
        <div className="voices">
          {testimonials.map(({name, role, text}) =>
            <figure key={name}><blockquote>“{text}”</blockquote><figcaption><strong>{name}</strong> · {role}</figcaption></figure>
          )}
        </div>
      </section>
      <section className="invite"><h2>Help a child keep learning</h2><Link to="#contact" className="action"><Heart size={18}/> Get in Touch</Link></section>
    </div>
  );
}
