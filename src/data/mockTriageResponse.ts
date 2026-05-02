export interface TriageAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  urgent: boolean;
}

export interface TriageResponse {
  domain: string;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  riskScore: number;
  summary: string;
  explanation: string;
  voiceText: string;
  topActions: TriageAction[];
  firstAidSteps: string[];
  fallbackMode: boolean;
}

export const mockResponses: Record<string, TriageResponse> = {
  'chest-pain': {
    domain: 'Cardiac Emergency',
    severity: 'critical',
    riskScore: 92,
    summary: 'Possible cardiac event detected',
    explanation:
      'Chest pain can indicate a heart attack. Immediate medical attention is critical. Do not ignore or delay seeking help.',
    voiceText:
      'I detected chest pain. This could be a heart attack. Please sit down, chew an aspirin if available, and call emergency services immediately.',
    topActions: [
      {
        id: 'a1',
        title: 'Call 911',
        description: 'Contact emergency services immediately',
        icon: 'phone',
        urgent: true,
      },
      {
        id: 'a2',
        title: 'Chew Aspirin',
        description: 'Chew 325mg aspirin unless allergic',
        icon: 'pill',
        urgent: true,
      },
      {
        id: 'a3',
        title: 'Sit & Rest',
        description: 'Sit upright, stay calm, loosen clothing',
        icon: 'armchair',
        urgent: false,
      },
    ],
    firstAidSteps: [
      'Call emergency services (911) immediately',
      'Have the person sit down and rest comfortably',
      'Loosen any tight clothing around the neck and chest',
      'Ask if they take heart medication and help them take it',
      'Chew one regular aspirin (325mg) unless allergic',
      'Monitor breathing and be ready for CPR if they become unresponsive',
      'Do not leave the person alone',
    ],
    fallbackMode: false,
  },

  'breathing-problem': {
    domain: 'Respiratory Emergency',
    severity: 'critical',
    riskScore: 88,
    summary: 'Severe breathing difficulty detected',
    explanation:
      'Difficulty breathing can be caused by asthma, allergic reaction, or other serious conditions. Quick action is essential.',
    voiceText:
      'I detected a breathing problem. Help the person sit upright. If they have an inhaler, help them use it. Call 911 if breathing does not improve.',
    topActions: [
      {
        id: 'a1',
        title: 'Call 911',
        description: 'If breathing worsens or lips turn blue',
        icon: 'phone',
        urgent: true,
      },
      {
        id: 'a2',
        title: 'Sit Upright',
        description: 'Keep person upright to ease breathing',
        icon: 'armchair',
        urgent: true,
      },
      {
        id: 'a3',
        title: 'Use Inhaler',
        description: 'Help use prescribed rescue inhaler',
        icon: 'wind',
        urgent: false,
      },
    ],
    firstAidSteps: [
      'Help the person sit upright — do not let them lie flat',
      'Ask if they have a rescue inhaler and help them use it',
      'Loosen tight clothing around the neck and chest',
      'Keep the person calm — anxiety worsens breathing difficulty',
      'Call 911 if breathing does not improve within a few minutes',
      'Monitor for signs of severe allergic reaction (swelling, hives)',
      'Do not give them anything to eat or drink',
    ],
    fallbackMode: false,
  },

  'injury-accident': {
    domain: 'Trauma Emergency',
    severity: 'high',
    riskScore: 78,
    summary: 'Injury or accident reported',
    explanation:
      'Injuries from accidents can involve fractures, head trauma, or internal injuries. Stabilize the person and seek medical help.',
    voiceText:
      'I detected an injury or accident. Do not move the person if you suspect spinal injury. Apply pressure to any bleeding and call for help.',
    topActions: [
      {
        id: 'a1',
        title: 'Call 911',
        description: 'Get professional medical help on the way',
        icon: 'phone',
        urgent: true,
      },
      {
        id: 'a2',
        title: 'Stop Bleeding',
        description: 'Apply firm pressure with clean cloth',
        icon: 'shield',
        urgent: true,
      },
      {
        id: 'a3',
        title: "Don't Move",
        description: 'Keep person still if spinal injury possible',
        icon: 'alert-triangle',
        urgent: false,
      },
    ],
    firstAidSteps: [
      'Ensure the scene is safe before approaching',
      'Call 911 or local emergency number',
      'Do not move the person unless they are in immediate danger',
      'Apply direct pressure to any bleeding wounds',
      'Check for responsiveness and breathing',
      'Immobilize any suspected fractures',
      'Keep the person warm and monitor until help arrives',
    ],
    fallbackMode: false,
  },

  bleeding: {
    domain: 'Hemorrhage Emergency',
    severity: 'high',
    riskScore: 82,
    summary: 'Active bleeding detected',
    explanation:
      'Uncontrolled bleeding can become life-threatening quickly. Apply pressure and seek emergency care immediately.',
    voiceText:
      'I detected bleeding. Apply firm, direct pressure to the wound with a clean cloth. Do not remove the cloth. Call 911 if bleeding is severe.',
    topActions: [
      {
        id: 'a1',
        title: 'Apply Pressure',
        description: 'Firm direct pressure on the wound',
        icon: 'shield',
        urgent: true,
      },
      {
        id: 'a2',
        title: 'Call 911',
        description: 'If bleeding is heavy or does not stop',
        icon: 'phone',
        urgent: true,
      },
      {
        id: 'a3',
        title: 'Elevate',
        description: 'Raise injured area above heart level',
        icon: 'arrow-up',
        urgent: false,
      },
    ],
    firstAidSteps: [
      'Apply firm, direct pressure with a clean cloth or bandage',
      'Do not remove the first cloth — add more on top if needed',
      'Elevate the injured area above the heart if possible',
      'If bleeding soaks through, apply more pressure — do not remove',
      'Call 911 for heavy bleeding or if it does not slow down',
      'Apply a tourniquet only as a last resort for life-threatening limb bleeding',
      'Keep the person calm and lying down to prevent shock',
    ],
    fallbackMode: false,
  },
};

export const defaultResponse: TriageResponse = {
  domain: 'General Emergency',
  severity: 'moderate',
  riskScore: 50,
  summary: 'Emergency situation reported',
  explanation:
    'An emergency situation has been detected. Please describe what is happening so we can provide specific guidance.',
  voiceText:
    'I received your emergency alert. Please describe what is happening so I can provide the right guidance.',
  topActions: [
    {
      id: 'a1',
      title: 'Call 911',
      description: 'Contact emergency services',
      icon: 'phone',
      urgent: true,
    },
    {
      id: 'a2',
      title: 'Stay Calm',
      description: 'Take deep breaths and assess the situation',
      icon: 'heart',
      urgent: false,
    },
    {
      id: 'a3',
      title: 'Find Help',
      description: 'Alert someone nearby for assistance',
      icon: 'users',
      urgent: false,
    },
  ],
  firstAidSteps: [
    'Assess the situation and ensure your own safety',
    'Call emergency services (911) if needed',
    'Check if the person is responsive and breathing',
    'Apply basic first aid as appropriate',
    'Stay with the person until help arrives',
  ],
  fallbackMode: false,
};
