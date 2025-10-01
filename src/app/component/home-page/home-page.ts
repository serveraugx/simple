import { Component } from '@angular/core';
import { GraduationCap, ArrowRight, Clock, BookOpen, Award, Trophy, Heart, Shield, Syringe, CheckCircle, Users } from 'lucide-angular';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage {
GraduationCap = GraduationCap;
  ArrowRight = ArrowRight;
  Clock = Clock;
  BookOpen = BookOpen;
  Award = Award;
  Trophy = Trophy;

  courses = [
    {
      id: 1,
      title: 'WP1: Basic First Aid',
      description: 'Learn essential life-saving techniques for emergencies.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: Heart,
      duration: '4 weeks',
      modules: '8 modules'
    },
    {
      id: 2,
      title: 'WP2: Emergency Care Training',
      description: 'Enhance your ability to respond quickly and effectively.',
      image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: Shield,
      duration: '6 weeks',
      modules: '12 modules'
    },
    {
      id: 3,
      title: 'WP3: Vaccination Basics',
      description: 'Understand the fundamentals of immunization programs.',
      image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: Syringe,
      duration: '3 weeks',
      modules: '6 modules'
    }
  ];

  features = [
    { icon: CheckCircle, text: 'Self-paced Learning', description: 'Study at your own pace' },
    { icon: Users, text: 'Expert Instructors', description: 'Learn from the best' },
    { icon: Award, text: 'Certified Programs', description: 'Industry-recognized certificates' }
  ];

  stats = [
    { number: '10,000+', label: 'Students Enrolled' },
    { number: '95%', label: 'Completion Rate' },
    { number: '4.8/5', label: 'Average Rating' }
  ];


}