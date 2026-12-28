// Local-only reference data. No network, phone, or storage required.
export default {
  math: [
    { title: 'Quadratic roots', formula: 'x=(-b±√D)/2a', note: 'D=b²−4ac' },
    { title: 'Discriminant', formula: 'D=b²−4ac', note: 'D>0: 2 roots; D=0: 1; D<0: no real roots' },
    { title: 'Pythagorean theorem', formula: 'a²+b²=c²', note: 'For a right triangle; c is the hypotenuse.' },
    { title: 'Circle area', formula: 'S=πr²', note: 'r is the radius.' },
    { title: 'Rectangle area', formula: 'S=a·b', note: 'a and b are side lengths.' },
    { title: 'Speed', formula: 'v=s/t', note: 'Distance divided by time.' }
  ],
  physics: [
    { title: 'Newton I', formula: 'ΣF=0 → v=constant', note: 'An object keeps its state unless a net force acts.' },
    { title: 'Newton II', formula: 'F=ma', note: 'Net force equals mass times acceleration.' },
    { title: 'Newton III', formula: 'F₁₂=−F₂₁', note: 'Interaction forces are equal and opposite.' },
    { title: 'Ohm’s law', formula: 'I=U/R', note: 'Current = voltage / resistance.' },
    { title: 'Power', formula: 'P=U·I', note: 'Electrical power.' },
    { title: 'Density', formula: 'ρ=m/V', note: 'Mass divided by volume.' }
  ]
}
