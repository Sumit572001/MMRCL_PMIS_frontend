import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Info,
  Shield,
  FileText,
  UploadCloud,
  History,
  Share2,
  Printer,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Layers,
  Download,
  ExternalLink,
  Lock,
  User,
  Building,
  Building2,
  Globe,
  Home,
  Hotel,
  RefreshCw,
  Search,
  Filter,
  FileCheck,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  FileSpreadsheet,
  LogOut,
  BarChart3,
  Compass,
  Award,
  ShieldAlert,
  Wrench,
  ClipboardList,
  Folder,
  File,
  ChevronLeft,
  ArrowLeft,
  MoreVertical,
  MessageSquare,
  MessageCircle,
  Send,
  FolderKanban,
  KeyRound,
  Mail,
  Trash2,
  Bell,
  LayoutDashboard,
  Paperclip,
  X,
  Image,
  Plus,
  ChevronDown,
  FileQuestion,
  GripVertical,
  Calendar,
  List,
  Grid,
  ArrowRight,
  PhoneCall,
  Receipt,
  ReceiptIndianRupee,
  IndianRupee,
  FileWarning,
  Presentation,
  RotateCcw
} from 'lucide-react';
import api, { authAPI, submittalsAPI, documentsAPI, shareAPI, tenderAPI, contractualAPI, generalDocsAPI } from './utils/api';
import { DocxViewer, ExcelViewer, PptxViewer } from './components/OfficeViewers';
const renderHighlightedText = (text) => {
  if (!text || typeof text !== 'string') return text;
  if (!text.includes('==')) return text;
  const parts = text.split(/(==.*?==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      const content = part.slice(2, -2);
      return (
        <mark key={idx} className="bg-amber-200 text-amber-950 font-bold px-1 py-0.5 rounded shadow-2xs">
          {content}
        </mark>
      );
    }
    return part;
  });
};

const approvedNocsData = [
  {
    id: '1',
    category: 'Liasoning Architect',
    title: '1. Layout Approval',
    shortName: 'Layout Approval',
    isGreenHighlighted: true,
    status: 'Application submitted on 31/07/2026',
    statusType: 'Completed',
    responsibility: 'NECPL',
    expectedDate: '29/09/2026',
    dateHistory: [
      { text: '14/08/2026', strike: true },
      { text: '25/08/2026', strike: true },
      { text: '30/08/2026', strike: true },
      { text: '05/09/2026', strike: true },
      { text: '15/09/2026', strike: true },
      { text: '25/09/2026', strike: true },
      { text: '29/09/2026', strike: false }
    ],
    remark: [
      '* Layout approval is under process with BP Cell, Western Suburb-1.',
      '* Site visit is completed on 25/08/2026.',
      '* Status of proposal: Approved on 16/09/2026',
      '* Registration of terms & conditions by Project proponent and payment to the MCGM authority is completed on 24/09/2026.',
      '==Final Layout issued on 29/09/2026.=='
    ]
  },
  {
    id: '2a',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. a) Fire Noc (Received for all three sites)',
    shortName: 'Fire NOC',
    isGreenHighlighted: true,
    status: 'Application submitted to CFO on 27/07/2026\n\nScrutiny fees paid on 07/08/2026 for Executive Quarters, Metro Bhavan and for Dharavi plot.',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '24/09/2026',
    dateHistory: [
      { text: '14/08/2026', strike: true },
      { text: '20/08/2026', strike: true },
      { text: '25/08/2026', strike: true },
      { text: '05/09/2026', strike: true },
      { text: '15/09/2026', strike: true },
      { text: '18/09/2026', strike: true },
      { text: '24/09/2026', strike: false }
    ],
    remark: [
      '* Scrutiny has been completed by the Byculla, Marol and Borivali Divisional Fire Officers (DFOs).',
      '*Compliance after scrutiny is completed by SPA.',
      '*Current Status of Dharavi proposal:- ==NOC Received 09/09/2026.==',
      '*Current Status of Ex. Staff Quarter proposal: - ==NOC Received on 09/09/2026.==',
      '*Current Status of Metro Bhavan proposal: ==NOC Received on 24/09/2026.=='
    ]
  },
  {
    id: '2b',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. b) Water Noc',
    shortName: 'Water NOC',
    isGreenHighlighted: true,
    status: 'Received',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '25/08/2026',
    dateHistory: [
      { text: '25/08/2026', strike: true }
    ],
    remark: [
      'Required as per Terms & conditions of Layout Approval. However, it was required for EC approval before 1st Meeting.'
    ]
  },
  {
    id: '2c',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. c) Drainage Noc',
    shortName: 'Drainage NOC',
    isGreenHighlighted: true,
    status: 'Received',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '05/09/2026',
    dateHistory: [
      { text: '05/09/2026', strike: true }
    ],
    remark: [
      'Required as per Terms & conditions of Layout Approval. However, it was required for EC approval before 1st Meeting.'
    ]
  },
  {
    id: '2d',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. d) Garden/Tree Noc',
    shortName: 'Garden/Tree NOC',
    isGreenHighlighted: false,
    status: 'Required on MMRCL letter head',
    statusType: 'Pending',
    responsibility: 'SPA to give recommendation',
    expectedDate: '15/10/2026',
    dateHistory: [
      { text: '15/09/2026', strike: true },
      { text: '25/09/2026', strike: true },
      { text: '15/10/2026', strike: false }
    ],
    remark: [
      'Required as per Terms & conditions of Layout Approval. However, it was required for EC approval before 1st Meeting.'
    ]
  },
  {
    id: '2e',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. e) Solid Waste Noc',
    shortName: 'Solid Waste NOC',
    isGreenHighlighted: true,
    status: 'Received',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '25/09/2026',
    dateHistory: [
      { text: '25/09/2026', strike: true }
    ],
    remark: [
      'Required as per Terms & conditions of Layout Approval. However, it was required for EC approval before 1st Meeting.'
    ]
  },
  {
    id: '2f',
    category: 'Liasoning Architect',
    group: '2. NOCs',
    title: '2. f) Storm Water Noc',
    shortName: 'Storm Water NOC',
    isGreenHighlighted: true,
    status: 'Received',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '15/10/2026',
    dateHistory: [
      { text: '15/10/2026', strike: true }
    ],
    remark: [
      'Required as per Terms & conditions of Layout Approval. However, it was required for EC approval before 1st Meeting.'
    ]
  },
  {
    id: '3',
    category: 'Liasoning Architect',
    title: '3. RG Architect',
    shortName: 'RG Architect',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: 'SPA',
    expectedDate: 'Received',
    dateHistory: [],
    remark: [
      'Received'
    ]
  },
  {
    id: '4',
    category: 'Liasoning Architect',
    title: '4. Aviation NOC.',
    shortName: 'Aviation NOC',
    isGreenHighlighted: false,
    status: '1.Application submitted for Dharavi 04.08.2026\n2. Application submitted for Metro Bhavan & staff quarters on 07.08.2026',
    statusType: 'Submitted',
    responsibility: 'NECPL',
    expectedDate: '15/11/2026',
    dateHistory: [
      { text: '07/09/2026', strike: true },
      { text: '30/09/2026', strike: true },
      { text: '10/10/2026', strike: true },
      { text: '30/10/2026', strike: true },
      { text: '15/11/2026', strike: false }
    ],
    remark: [
      'Both applications are rejected. Revise submission done by NECPL on 18/08/2026.',
      '==MB&SQ Online application accepted, and site visit also completed 25/09/2026.==',
      '==Dharavi revised application accepted..==',
      'It is required for EC before EC\'s 1st Meeting.'
    ]
  },
  {
    id: '5',
    category: 'Liasoning Architect',
    title: '5. Revised Demarcation for 30 Ha plot',
    shortName: 'Revised Demarcation for 30 Ha',
    isGreenHighlighted: false,
    status: 'MMRCL has submitted request letter on 05/08/2026',
    statusType: 'Submitted',
    responsibility: 'NECPL',
    expectedDate: '-',
    dateHistory: [],
    remark: [
      '*NECPL requires to arrange demarcation.',
      '*CTSO letter dt. 25/08/2026 informed for payment for Demarcation. ==Challan generated on 10/09/2026, Payment done by MMRCL. CTSO will convey date for joint demarcation.==',
      '==It will be required till CC.=='
    ]
  },
  {
    id: '6',
    category: 'Clearance Documentation',
    title: '6. Dharavi IOD **',
    shortName: 'Dharavi IOD',
    isGreenHighlighted: false,
    status: 'IOD proposal has been submitted offline to BP Cell, City Office, Wadala.',
    statusType: 'Submitted',
    responsibility: 'SPA/NECPL',
    expectedDate: '30/10/2026',
    dateHistory: [
      { text: 'For Submission', isHeader: true },
      { text: '24/08/2026', strike: true },
      { text: '28/08/2026', strike: true },
      { text: '05/09/2026', strike: true },
      { text: '18/09/2026', strike: true },
      { text: '21/09/2026', strike: false },
      { text: 'For IOD approval', isHeader: true },
      { text: '15/10/2026', strike: true },
      { text: '30/10/2026', strike: false }
    ],
    remark: [
      '* Scrutiny for offline application is under process.',
      '* ==IOD online Application submitted on 21/09/2026.==',
      '* Current status of proposal: ==BMC Sub-Engineer ➔ AE ➔ EE ➔ Dy. CE ➔ CE ➔ Hon\'ble MC==',
      '==(MCGM Site visit completed on 09/10/2026. Ask for resubmission for land reservation clarification)=='
    ]
  },
  {
    id: '7',
    category: 'Clearance Documentation',
    title: '7. DP Remarks for Dharavi',
    shortName: 'DP Remarks for Dharavi',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: '-',
    expectedDate: '18/09/2026',
    dateHistory: [
      { text: '18/09/2026', strike: false }
    ],
    remark: [
      'MMRCL request letter issued on 10/09/2026 for DP remarks.',
      '==DP remarks received on 18/09/2026.=='
    ]
  },
  {
    id: '8',
    category: 'Clearance Documentation',
    title: '8. Survey remarks of Dharavi for IOD',
    shortName: 'Survey remarks of Dharavi for IOD',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: 'NECPL',
    expectedDate: '07/10/2026',
    dateHistory: [
      { text: '07/10/2026', strike: false }
    ],
    remark: [
      'Application submitted on 21/09/2026.',
      '==Required for IOD scrutiny for Dharavi site and received on 07/10/2026.=='
    ]
  },
  {
    id: '9',
    category: 'Clearance Documentation',
    title: '9. Metro Bhavan IOD',
    shortName: 'Metro Bhavan IOD',
    isGreenHighlighted: false,
    status: '-',
    statusType: 'Submitted',
    responsibility: 'SPA/NECPL',
    expectedDate: '02/11/2026',
    dateHistory: [
      { text: 'For Submission', isHeader: true },
      { text: '05/09/2026', strike: true },
      { text: '18/09/2026', strike: true },
      { text: '25/09/2026', strike: true },
      { text: '29/09/2026', strike: true },
      { text: 'For IOD approval', isHeader: true },
      { text: '15/10/2026', strike: true },
      { text: '30/10/2026', strike: true },
      { text: '02/11/2026', strike: false }
    ],
    remark: [
      '==IOD online Application submitted on 05/10/2026 to Western Suburb–1, MCGM after getting layout approval.==',
      'Current status of proposal :==BMC Sub-Engineer ➔ AE ➔ EE ➔ Dy. CE ➔ CE ➔ Hon\'ble MC==',
      'IOD approved on dated 02/11/2026.'
    ]
  },
  {
    id: '10',
    category: 'Clearance Documentation',
    title: '10. Executive Staff quarter IOD',
    shortName: 'Executive Staff Quarter IOD',
    isGreenHighlighted: false,
    status: '-',
    statusType: 'Submitted',
    responsibility: 'SPA/NECPL',
    expectedDate: '02/11/2026',
    dateHistory: [
      { text: 'For Submission', isHeader: true },
      { text: '05/09/2026', strike: true },
      { text: '18/09/2026', strike: true },
      { text: '25/09/2026', strike: true },
      { text: '29/09/2026', strike: true },
      { text: 'For IOD approval', isHeader: true },
      { text: '15/10/2026', strike: true },
      { text: '30/10/2026', strike: true },
      { text: '02/11/2026', strike: false }
    ],
    remark: [
      '==IOD online Application submitted on 05/10/2026 to Western Suburb–1, MCGM after getting layout approval.==',
      'Current status of proposal :==BMC Sub-Engineer ➔ AE ➔ EE ➔ Dy. CE ➔ CE ➔ Hon\'ble MC==',
      'IOD approved on dated 02/11/2026.'
    ]
  },
  {
    id: '11',
    category: 'Clearance Documentation',
    title: '11. DP Remarks for MB&SQ',
    shortName: 'DP Remarks for MB&SQ',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: '-',
    expectedDate: 'Received',
    dateHistory: [],
    remark: [
      'Received'
    ]
  },
  {
    id: '12',
    category: 'Clearance Documentation',
    title: '12. Project Proponent authorization',
    shortName: 'Project Proponent Authorization',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Completed',
    responsibility: 'NECPL',
    expectedDate: '10/08/2026',
    dateHistory: [
      { text: '10/08/2026', strike: false }
    ],
    remark: [
      'Completed on 10/08/2026'
    ]
  },
  {
    id: '13',
    category: 'Clearance Documentation',
    title: '13. Consolidate statement for EC approval',
    shortName: 'Consolidate Statement for EC Approval',
    isGreenHighlighted: true,
    status: 'NECPL environment consultants has provided.',
    statusType: 'Completed',
    responsibility: 'NECPL',
    expectedDate: '18/09/2026',
    dateHistory: [
      { text: '24/08/2026', strike: true },
      { text: '31/08/2026', strike: true },
      { text: '02/09/2026', strike: true },
      { text: '09/09/2026', strike: true },
      { text: '15/09/2026', strike: true },
      { text: '18/09/2026', strike: false }
    ],
    remark: [
      'SPA submitted EC Consolidate statement on ==18/09/2026 and approved by MMRC on 18/09/2026.=='
    ]
  },
  {
    id: '14',
    category: 'Clearance Documentation',
    title: '14. EC registration',
    shortName: 'EC Registration',
    isGreenHighlighted: true,
    status: 'Registration completed on 10/08/2026.',
    statusType: 'Completed',
    responsibility: 'NECPL',
    expectedDate: '10/08/2026',
    dateHistory: [
      { text: '15/09/2026', strike: true },
      { text: '19/09/2026', strike: true },
      { text: '10/08/2026', strike: false }
    ],
    remark: [
      'Application submitted on 19/09/2026 and ==payment made by NECPL on 23/09/2026.=='
    ]
  },
  {
    id: '15',
    category: 'Clearance Documentation',
    title: '15. Geotechnical Investigation agency letter',
    shortName: 'Geotechnical Investigation Agency Letter',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: 'MMRCL',
    expectedDate: '-',
    dateHistory: [],
    remark: [
      'Received.'
    ]
  },
  {
    id: '16',
    category: 'Clearance Documentation',
    title: '16. FSI and Non-FSI area for each building, as per the Car Depot drawings, required for submission towards Environmental Clearance.',
    shortName: 'FSI & Non-FSI Area Statement',
    isGreenHighlighted: true,
    status: '-',
    statusType: 'Received',
    responsibility: 'SPA',
    expectedDate: '-',
    dateHistory: [],
    remark: [
      'Received.'
    ]
  },
  {
    id: '17',
    category: 'Clearance Documentation',
    title: '17. Environment Clearance for MB &SQ',
    shortName: 'Environment Clearance for MB & SQ',
    isGreenHighlighted: false,
    status: '-',
    statusType: 'Pending',
    responsibility: '-',
    expectedDate: '15/11/2026',
    dateHistory: [
      { text: '30/09/2026', strike: true },
      { text: '30/10/2026', strike: true },
      { text: '15/11/2026', strike: false }
    ],
    remark: [
      '==MPCB Site visit completed at Aarey site on 30/09/2026 and their report is uploaded.==',
      '==1st Meeting conducted on 29/10/2026. And Minutes of Meeting of 1st Meeting available on 2/11/2026.==',
      '==Target Date for EC is 15/11/2026.=='
    ]
  }
];

const PROJECT_GALLERY_IMAGES = [
  {
    id: 1,
    title: 'Metro Bhawan Main Elevation',
    subtitle: 'Architectural Rendering - Commercial Hub',
    src: '/uploads/metro_bhawan.jpg',
    fallbackSrc: 'https://projectmanagement.nyatigroup.com:5005/uploads/metro_bhawan.jpg'
  },
  {
    id: 2,
    title: 'Commercial & Residential Complex View 1',
    subtitle: 'Metro Bhawan & Staff Quarters Rendering',
    src: '/uploads/project_img_1.jpg',
    fallbackSrc: 'https://projectmanagement.nyatigroup.com:5005/uploads/project_img_1.jpg'
  },
  {
    id: 3,
    title: 'Executive Staff Quarters High-Rise Tower',
    subtitle: 'Project 2 Residential Andheri Tower Rendering',
    src: '/uploads/project_img_2.jpg',
    fallbackSrc: 'https://projectmanagement.nyatigroup.com:5005/uploads/project_img_2.jpg'
  },
  {
    id: 4,
    title: 'Twin Residential Towers View',
    subtitle: 'Executive Staff Quarters Architectural Design',
    src: '/uploads/project_img_3.jpg',
    fallbackSrc: 'https://projectmanagement.nyatigroup.com:5005/uploads/project_img_3.jpg'
  }
];

function ProjectGalleryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(PROJECT_GALLERY_IMAGES.length - 1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((curr) => {
        setPrevIndex(curr);
        return (curr + 1) % PROJECT_GALLERY_IMAGES.length;
      });
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm max-w-4xl md:max-w-5xl w-full p-2 flex justify-center items-center">
        <div className="relative w-full h-[320px] sm:h-[400px] md:h-[460px] lg:h-[500px] bg-white flex items-center justify-center overflow-hidden rounded-xl">
          {PROJECT_GALLERY_IMAGES.map((img, idx) => {
            const isCurrent = idx === currentIndex;
            const isPrev = idx === prevIndex;

            let positionClass = 'translate-x-full opacity-0 z-0';
            if (isCurrent) {
              positionClass = 'translate-x-0 opacity-100 z-10';
            } else if (isPrev) {
              positionClass = '-translate-x-full opacity-0 z-0';
            }

            return (
              <div
                key={img.id}
                className={`absolute inset-0 w-full h-full flex items-center justify-center transition-transform duration-700 ease-in-out ${positionClass}`}
              >
                <img
                  src={img.src}
                  alt={img.title || "Project Architectural Rendering"}
                  className="w-full h-full object-contain rounded-xl hover:scale-[1.005] transition-transform duration-300"
                  onError={(e) => {
                    if (img.fallbackSrc && e.target.src !== img.fallbackSrc) {
                      e.target.src = img.fallbackSrc;
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function App() {
  // Authentication & RBAC states
  const [currentUser, setCurrentUser] = useState(null);
  const [allUsersList, setAllUsersList] = useState([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeSection, setActiveSection] = useState('Project Details');
  const [commercialProgress, setCommercialProgress] = useState(0);
  const [residentialProgress, setResidentialProgress] = useState(0);
  const [dharaviProgress, setDharaviProgress] = useState(0);

  // Sidebar hover & collapse states
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isSidebarPinned, setIsSidebarPinned] = useState(false);
  const isSidebarExpanded = isSidebarHovered || isSidebarPinned;

  // Project dropdown navigation states (click or hover to expand)
  const [activeProjectStructure, setActiveProjectStructure] = useState('Project 1 Metro Bhawan Commercial Andheri');
  const [isProjectStructureExpanded, setIsProjectStructureExpanded] = useState(false);
  const [isProjectStructureHovered, setIsProjectStructureHovered] = useState(false);
  const [openSubStructures, setOpenSubStructures] = useState({
    'Overall Project': false,
    'Project 1 Metro Bhawan Commercial Andheri': false,
    'Project 2 Executive Staff Quarters Residential Andheri': false,
    'Project 3 Non-Executive Staff Quarters Residential Dharavi': false
  });

  const toggleSubStructure = (structureName) => {
    setOpenSubStructures(prev => ({
      ...prev,
      [structureName]: !prev[structureName]
    }));
  };

  // Approved NOC's section states
  const [selectedNocId, setSelectedNocId] = useState('1');
  const [nocViewMode, setNocViewMode] = useState('split'); // 'split' | 'table'
  const [nocSearchQuery, setNocSearchQuery] = useState('');
  const [isNocDropdownOpen, setIsNocDropdownOpen] = useState(false);
  const [expandedFoldersMap, setExpandedFoldersMap] = useState({});
  const [targetCategoryForCreateFolder, setTargetCategoryForCreateFolder] = useState('ROOT');

  // Captcha states
  const [captchaCode, setCaptchaCode] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');

  const generateCaptcha = () => {
    const chars = '23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    setCaptchaInput('');
  };

  // Multi-step Forgot Password OTP states
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: Email, 2: OTP, 3: Reset Password
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [showForgotNewPass, setShowForgotNewPass] = useState(false);
  const [showForgotConfirmPass, setShowForgotConfirmPass] = useState(false);
  const [forgotErrorMsg, setForgotErrorMsg] = useState('');
  const [forgotSuccessMsg, setForgotSuccessMsg] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  // 2-Minute Countdown Timer (120 seconds)
  const [otpTimerSeconds, setOtpTimerSeconds] = useState(120);
  const [otpExpired, setOtpExpired] = useState(false);

  useEffect(() => {
    let interval = null;
    if (showForgotPasswordModal && forgotStep === 2 && otpTimerSeconds > 0) {
      interval = setInterval(() => {
        setOtpTimerSeconds((prev) => {
          if (prev <= 1) {
            setOtpExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (otpTimerSeconds === 0 && forgotStep === 2) {
      setOtpExpired(true);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showForgotPasswordModal, forgotStep, otpTimerSeconds]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleOpenForgotPassword = () => {
    setForgotStep(1);
    setForgotEmail('');
    setForgotOtp('');
    setForgotNewPassword('');
    setForgotConfirmPassword('');
    setShowForgotNewPass(false);
    setShowForgotConfirmPass(false);
    setForgotErrorMsg('');
    setForgotSuccessMsg('');
    setOtpTimerSeconds(120);
    setOtpExpired(false);
    setShowForgotPasswordModal(true);
  };

  // Step 1: Send OTP to Email
  const handleForgotStep1Submit = async (e) => {
    e.preventDefault();
    setForgotErrorMsg('');
    setForgotSuccessMsg('');

    if (!forgotEmail.trim()) {
      setForgotErrorMsg('Please enter your registered Email ID / User ID.');
      return;
    }

    setForgotLoading(true);
    try {
      const res = await authAPI.sendOtp(forgotEmail.trim());
      if (res && res.success) {
        if (res.email) setForgotEmail(res.email);
        setForgotStep(2);
        setOtpTimerSeconds(120);
        setOtpExpired(false);
        setForgotSuccessMsg(res.message || `5-digit OTP sent successfully to ${forgotEmail.trim()}`);
      } else {
        setForgotErrorMsg(res?.message || 'Failed to send OTP.');
      }
    } catch (err) {
      setForgotErrorMsg(err.response?.data?.message || 'Error sending OTP. Please check your Email ID.');
    } finally {
      setForgotLoading(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    setForgotErrorMsg('');
    setForgotSuccessMsg('');
    setForgotLoading(true);
    try {
      const res = await authAPI.sendOtp(forgotEmail.trim());
      if (res && res.success) {
        setOtpTimerSeconds(120);
        setOtpExpired(false);
        setForgotOtp('');
        setForgotSuccessMsg(`New 5-digit OTP sent to ${forgotEmail.trim()}`);
      } else {
        setForgotErrorMsg(res?.message || 'Failed to resend OTP.');
      }
    } catch (err) {
      setForgotErrorMsg(err.response?.data?.message || 'Failed to resend OTP.');
    } finally {
      setForgotLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleForgotStep2Submit = async (e) => {
    e.preventDefault();
    setForgotErrorMsg('');
    setForgotSuccessMsg('');

    if (!forgotOtp.trim()) {
      setForgotErrorMsg('Please enter the 5-digit OTP code.');
      return;
    }

    if (forgotOtp.trim().length !== 5) {
      setForgotErrorMsg('OTP code must be exactly 5 digits.');
      return;
    }

    if (otpExpired) {
      setForgotErrorMsg('OTP code has expired (2-minute limit). Please click Resend OTP.');
      return;
    }

    setForgotLoading(true);
    try {
      const res = await authAPI.verifyOtp(forgotEmail.trim(), forgotOtp.trim());
      if (res && res.success) {
        setForgotStep(3);
        setForgotSuccessMsg('OTP verified successfully! Set your new password below.');
      } else {
        setForgotErrorMsg(res?.message || 'Invalid OTP code.');
      }
    } catch (err) {
      setForgotErrorMsg(err.response?.data?.message || 'Invalid or expired OTP code.');
    } finally {
      setForgotLoading(false);
    }
  };

  // Step 3: Password Reset Submit
  const handleForgotStep3Submit = async (e) => {
    e.preventDefault();
    setForgotErrorMsg('');
    setForgotSuccessMsg('');

    if (!forgotNewPassword) {
      setForgotErrorMsg('Please enter a new password.');
      return;
    }

    if (forgotNewPassword.length < 4) {
      setForgotErrorMsg('Password must be at least 4 characters long.');
      return;
    }

    if (forgotNewPassword !== forgotConfirmPassword) {
      setForgotErrorMsg('New Password and Confirm Password do not match!');
      return;
    }

    setForgotLoading(true);
    try {
      const res = await authAPI.resetPassword(forgotEmail.trim(), forgotNewPassword);
      if (res && res.success) {
        setForgotSuccessMsg('Password updated successfully in database!');
        setLoginEmail(forgotEmail.trim());
        setLoginPassword('');
        setErrorMsg('Password reset successfully! Please sign in with your new password.');
        setTimeout(() => {
          setShowForgotPasswordModal(false);
          setForgotLoading(false);
        }, 1200);
      } else {
        setForgotErrorMsg(res?.message || 'Password reset failed.');
        setForgotLoading(false);
      }
    } catch (err) {
      setForgotErrorMsg(err.response?.data?.message || 'Failed to update password in database.');
      setForgotLoading(false);
    }
  };

  // =========================================================================
  // PRE-AUTHORIZED REGISTRATION EMAILS & USER IDS (WHITELIST)
  // A user CANNOT register or create a password unless their Email ID is in this list.
  // When a new user provides their Email ID, add it here to allow them to register:
  // =========================================================================
  const AUTHORIZED_REGISTRATION_EMAILS = [
    'md.aasim@mmrcl.com',
    'rajesh.patil@mmrcl.com',
    'sachin.aher@mmrcl.com',
    'vikrant.tewathia@mmrcl.com',
    'vishwas.ajnalkar@mmrcl.com',
    'ashish.saxena@mmrcl.com',
    'neha.bhoi@mmrcl.com',
    'rajeev.kumar@mmrcl.com',
    'sudhir.sahare@mmrcl.com',
    'rutesh.jadhav@mmrcl.com',
    'sumit.patil@mmrcl.com',
    'arch.mmrcl@gmail.com',
    'pmc.mmrcl@gmail.com',
    'coordination.mmrcl@nyatigroup.com',
    'qualitypmc123@gmail.com',
    'pmcsafety30@gmail.com',
    'safety.mmrc@mmrcl.com',
    'sumit.verma@nyatigroup.com',
    'vinod.nemade@nyatigroup.com',
    'aupadhyay@fpindia.com',
    'nyatigroup1997@gmail.com',
    'sv0572001@gmail.com',
    'necpl@pmis.com',
    'mmrcl@pmis.com',
    'pmc@pmis.com',
    'contractor@pmis.com',
    'engineer@pmis.com',
    'employer@pmis.com',
    // Authorized User IDs
    'necpl',
    'mmrcl',
    'pmc',
    'contractor',
    'engineer',
    'employer',
    'quality_pmc',
    'safety_pmc',
    'safety_mmrcl',
    'vinod.nemade',
    'aupadhyay'
  ];

  const isEmailAuthorizedForRegistration = (emailOrUserId) => {
    if (!emailOrUserId) return false;
    const clean = emailOrUserId.trim().toLowerCase();
    return AUTHORIZED_REGISTRATION_EMAILS.some(item => item.toLowerCase() === clean);
  };

  // Registration modal states
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [showUnauthorizedPopup, setShowUnauthorizedPopup] = useState(false);
  const [unauthorizedEmailAttempt, setUnauthorizedEmailAttempt] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [regErrorMsg, setRegErrorMsg] = useState('');
  const [regSuccessMsg, setRegSuccessMsg] = useState('');
  const [regLoading, setRegLoading] = useState(false);

  const handleOpenRegistration = () => {
    setRegEmail('');
    setRegPassword('');
    setRegConfirmPassword('');
    setRegErrorMsg('');
    setRegSuccessMsg('');
    setShowRegPassword(false);
    setShowRegConfirmPassword(false);
    setShowRegistrationModal(true);
  };

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault();
    setRegErrorMsg('');
    setRegSuccessMsg('');

    const targetEmail = regEmail.trim();
    if (!targetEmail) {
      setRegErrorMsg('Please enter your Email ID / User ID.');
      return;
    }

    // STRICT CHECK: Only pre-authorized Email IDs / User IDs can register and create password
    if (!isEmailAuthorizedForRegistration(targetEmail)) {
      setUnauthorizedEmailAttempt(targetEmail);
      setShowUnauthorizedPopup(true);
      setRegErrorMsg('This Email ID is not registered in the system. Please get your email registered by the Admin first.');
      return;
    }

    if (!regPassword) {
      setRegErrorMsg('Please create a password.');
      return;
    }

    if (regPassword.length < 4) {
      setRegErrorMsg('Password must be at least 4 characters long.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegErrorMsg('Create Password and Confirm Password do not match!');
      return;
    }

    setRegLoading(true);
    try {
      const res = await authAPI.register(targetEmail, regPassword);
      if (res && res.success) {
        setRegSuccessMsg(res.message || 'Registration successful!');
        setLoginEmail(targetEmail);
        setLoginPassword('');
        setErrorMsg('');
        setTimeout(() => {
          setShowRegistrationModal(false);
          setRegLoading(false);
        }, 1000);
      } else {
        if (res?.unauthorized) {
          setUnauthorizedEmailAttempt(targetEmail);
          setShowUnauthorizedPopup(true);
        }
        setRegErrorMsg(res?.message || 'Registration failed.');
        setRegLoading(false);
      }
    } catch (err) {
      console.error('Registration submit error:', err);
      if (err.response?.data?.unauthorized || err.response?.status === 403) {
        setUnauthorizedEmailAttempt(targetEmail);
        setShowUnauthorizedPopup(true);
      }
      const errMsg = err.response?.data?.message || err.message || 'Error saving user to database. Please try again.';
      setRegErrorMsg(errMsg);
      setRegLoading(false);
    }
  };

  // Contact Directory Modal State
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSearch, setContactSearch] = useState('');

  const contactDirectoryData = [
    {
      srNo: 1,
      organization: 'MMRCL',
      department: 'Civil',
      contacts: [
        { name: 'Md Aasim Sulaiman', designation: 'Executive Director (Tracks)', phone: '7208348350', email: 'md.aasim@mmrcl.com' },
        { name: 'Mr Rajesh Patil', designation: 'Deputy General Manager', phone: '9821927398', email: 'rajesh.patil@mmrcl.com' },
        { name: 'Mr Sachin Aher', designation: 'Deputy Engineer', phone: '8446127988', email: 'sachin.aher@mmrcl.com' }
      ]
    },
    {
      srNo: 2,
      organization: 'MMRCL',
      department: 'Architect',
      contacts: [
        { name: 'Mr Vikrant Tewathia', designation: 'Deputy General Manager', phone: '9650275552', email: 'vikrant.tewathia@mmrcl.com' }
      ]
    },
    {
      srNo: 3,
      organization: 'MMRCL',
      department: 'MEP',
      contacts: [
        { name: 'Dr Vishwas Ajnalkar', designation: 'General Manager (Electrical)', phone: '8411877003', email: 'vishwas.ajnalkar@mmrcl.com' },
        { name: 'Cdr Ashish Saxena', designation: 'Additional General Manager', phone: '7021704583', email: 'ashish.saxena@mmrcl.com' },
        { name: 'Ms Neha Bhoi', designation: 'Deputy Engineer', phone: '8551803173', email: 'neha.bhoi@mmrcl.com' }
      ]
    },
    {
      srNo: 4,
      organization: 'MMRCL',
      department: 'Telecom & IT',
      contacts: [
        { name: 'Mr Rajeev Kumar', designation: 'Principal Executive Director', phone: '9987645170', email: 'rajeev.kumar@mmrcl.com' },
        { name: 'Mr Sudhir Sahare', designation: 'Senior Deputy General Manager (Telecom)', phone: '7977813069', email: 'sudhir.sahare@mmrcl.com' },
        { name: 'Mr Rutesh Jadhav', designation: 'Assistant General Manager (Telecom)', phone: '9969512751', email: 'Rutesh.Jadhav@mmrcl.com' },
        { name: 'Mr Sumit Patil', designation: 'Deputy General Manager (IT)', phone: '9920209800', email: 'sumit.patil@mmrcl.com' }
      ]
    },
    {
      srNo: 5,
      organization: 'MMRCL',
      department: 'Safety',
      contacts: [
        { name: 'MMRCL Safety Team', designation: 'Safety', phone: '-', email: 'safety.mmrc@mmrcl.com' }
      ]
    },
    {
      srNo: 6,
      organization: 'PMC',
      department: '-',
      contacts: [
        { name: 'Mr. Madhavesh Kulkarni', designation: 'PMC team leader', phone: '9970592658', email: 'pmc.mmrcl@gmail.com' }
      ]
    },
    {
      srNo: 7,
      organization: 'PMC',
      department: '-',
      contacts: [
        { name: 'Ar. Priyadarshini Agrawal', designation: 'Architecture', phone: '88290 12085', email: 'arch.mmrcl@gmail.com' }
      ]
    },
    {
      srNo: 8,
      organization: 'PMC',
      department: 'Quality',
      contacts: [
        { name: 'PMC Quality Team', designation: 'Quality', phone: '-', email: 'qualitypmc123@gmail.com' }
      ]
    },
    {
      srNo: 9,
      organization: 'PMC',
      department: 'Safety',
      contacts: [
        { name: 'PMC Safety Team', designation: 'Safety', phone: '-', email: 'pmcsafety30@gmail.com' }
      ]
    },
    {
      srNo: 10,
      organization: 'NECPL',
      department: '-',
      contacts: [
        { name: 'Appaji Hongekar', designation: 'Sr. Zonal VP', phone: '9822261217', email: 'coordination.mmrcl@nyatigroup.com' },
        { name: 'Vinod Nemade', designation: 'Nyati Team', phone: '-', email: 'vinod.nemade@nyatigroup.com' }
      ]
    }
  ];

  // Data lists
  const [matrixItems, setMatrixItems] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState({
    totalMatrixCount: 22,
    totalDocs: 0,
    pendingDocs: 0,
    commentsIssued: 0,
    employerApproved: 0,
    transmittedDocs: 0
  });

  // UI state filters & tabs
  const [activeTab, setActiveTab] = useState('documents'); // 'documents' | 'matrix' | 'logs'
  const [matrixSearch, setMatrixSearch] = useState('');
  const [docSearch, setDocSearch] = useState('');
  const [generalDocSearch, setGeneralDocSearch] = useState('');
  const [generalDocDateSearch, setGeneralDocDateSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [rfiStructureFilter, setRfiStructureFilter] = useState('All');

  // Tender Documents States
  const [tenderDocs, setTenderDocs] = useState([]);
  const [tenderFolders, setTenderFolders] = useState([]);
  const [folderPath, setFolderPath] = useState([]);
  const [collapsedDateGroups, setCollapsedDateGroups] = useState({});
  const currentFolder = folderPath[folderPath.length - 1] || null;
  const selectedTenderFolder = currentFolder ? currentFolder.name : null;
  const selectedTenderFolderId = currentFolder ? currentFolder._id : null;

  const getDateCategory = (dateInput) => {
    if (!dateInput) return 'Earlier this year';
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return 'Earlier this year';

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const startOfYesterday = new Date(startOfToday);
    startOfYesterday.setDate(startOfYesterday.getDate() - 1);

    const startOfLastWeek = new Date(startOfToday);
    startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);

    const startOfLastMonth = new Date(startOfToday);
    startOfLastMonth.setDate(startOfLastMonth.getDate() - 30);

    if (d >= startOfToday) return 'Today';
    if (d >= startOfYesterday && d < startOfToday) return 'Yesterday';
    if (d >= startOfLastWeek && d < startOfYesterday) return 'Last week';
    if (d >= startOfLastMonth && d < startOfLastWeek) return 'Last month';
    return 'Earlier this year';
  };

  const getStructureType = (val) => {
    if (!val) return null;
    const s = val.toString().trim().toLowerCase();
    if (s.includes('project 1') || s.includes('metro bhawan') || s.includes('commercial andheri')) {
      return 'project_1';
    }
    if (s.includes('project 2') || s.includes('executive staff') || (s.includes('residential') && s.includes('andheri'))) {
      return 'project_2';
    }
    if (s.includes('project 3') || s.includes('non-executive') || s.includes('dharavi')) {
      return 'project_3';
    }
    if (s === 'overall project' || s.includes('overall project') || s === 'overall') {
      return 'overall';
    }
    return null;
  };

  const matchesStructure = (item, targetStructure) => {
    if (!targetStructure) return true;
    const tLow = targetStructure.toString().trim().toLowerCase();
    if (tLow === 'all') return true;

    const targetType = getStructureType(targetStructure);

    const itemCategory = (typeof item === 'object' && item !== null) ? item.category : item;
    const itemName = (typeof item === 'object' && item !== null) ? (item.name || item.originalName || '') : '';

    // Direct case-insensitive string equality
    if (itemCategory && itemCategory.toString().trim().toLowerCase() === tLow) {
      return true;
    }

    // Determine the structure type of the item from its category, or fallback to its name
    let itemType = getStructureType(itemCategory);
    if (!itemType && itemName) {
      itemType = getStructureType(itemName);
    }

    if (targetType) {
      if (itemType) {
        // Both target and item have a designated project structure -> they must match strictly!
        return itemType === targetType;
      }
      // If the item has no specific project structure tagged, show it in 'overall' as general/unassigned
      return targetType === 'overall';
    }

    return true;
  };

  const matchesFolderStructure = (folder, targetStructure) => {
    if (!targetStructure) return true;
    const tLow = targetStructure.toString().trim().toLowerCase();
    if (tLow === 'all') return true;

    // Default category folders (without category or with ALL/-/Root) are common across all project views
    if (!folder.category || folder.category === 'ALL' || folder.category === '-' || folder.category === 'Root') {
      return true;
    }

    return matchesStructure(folder.category, targetStructure);
  };

  const isStructureScoped = Boolean(activeProjectStructure && !['Tender Documents', 'Contractual Documents', 'RA Bill Tax Invoice'].includes(activeSection));

  const sectionCategoriesMap = {
    'Site Monitoring & Control': [
      '1. Initial Program and Works Program plus supporting information and narrative',
      '2. Monthly Program Update',
      '3. Three Month Rolling Program',
      '4. Three Week Rolling Program',
      '5. Monthly Progress Report',
      '6. Method Statements',
      '7. Interface Management Plan',
      '8. Monitoring, protection and replacement proposal reports.'
    ],
    'Project Monitoring & Control': [
      '1. Initial Program and Works Program plus supporting information and narrative',
      '2. Monthly Program Update',
      '3. Three Month Rolling Program',
      '4. Three Week Rolling Program',
      '5. Monthly Progress Report',
      '6. Method Statements',
      '7. Interface Management Plan',
      '8. Monitoring, protection and replacement proposal reports.'
    ],
    'Project Drawings': [
      '1. Works Drawings',
      '2. As built drawings',
      '3. Construction Reference Drawings'
    ],
    'Quality Management': [
      '1. Quality Plan',
      '2. Quality Control Register',
      '3. Reports of Quarterly Quality Audits',
      '4. Materials Submissions (documentation)',
      '5. Materials and Workmanship Test Results/Reports'
    ],
    'Environment, Health, and Safety (EHS)': [
      '1. Safety Plan',
      '2. Environment Plan'
    ],
    'MEP': [
      '1. Operation and Maintenance Manuals',
      '2. E & M Submissions'
    ],
    'MEP & IT': [
      '1. Operation and Maintenance Manuals',
      '2. E & M Submissions'
    ],
    'Project Communication & Letters': [
      '1. Minutes of Meeting',
      '2. Letter Correspondence',
      '3. All other submittals'
    ],
    'Project Documents & Registration': [
      '1. Minutes of Meeting',
      '2. Letter Correspondence',
      '3. All other submittals'
    ],
    'Non-Conformance Report (NCR)': [
      '1. NCR Reports',
      '2. Corrective Actions',
      '3. Closure & Verification'
    ]
  };

  const [showTenderUploadModal, setShowTenderUploadModal] = useState(false);
  const [tenderUploadCategory, setTenderUploadCategory] = useState('');
  const [showTenderFolderModal, setShowTenderFolderModal] = useState(false);
  const [targetParentFolderForCreate, setTargetParentFolderForCreate] = useState(null);
  const [tenderFolderNameInput, setTenderFolderNameInput] = useState('');
  const [tenderFolderCreating, setTenderFolderCreating] = useState(false);
  const [tenderUploadFile, setTenderUploadFile] = useState(null);
  const [tenderUploadName, setTenderUploadName] = useState('');
  const [tenderUploading, setTenderUploading] = useState(false);
  const [tenderLoading, setTenderLoading] = useState(false);
  const [activeFolderMenuId, setActiveFolderMenuId] = useState(null);
  const [activeFileMenuId, setActiveFileMenuId] = useState(null);
  const [activeFileMenuCoords, setActiveFileMenuCoords] = useState(null);
  const [activeSubFileMenuId, setActiveSubFileMenuId] = useState(null);
  const [activeSubFileMenuCoords, setActiveSubFileMenuCoords] = useState(null);
  const [activeAuthorityDropdownId, setActiveAuthorityDropdownId] = useState(null);
  const [activeAuthorityDropdownCoords, setActiveAuthorityDropdownCoords] = useState(null);

  // Auto-close floating dropdowns on window scroll, resize, or outside pointerdown
  const floatingMenuOpenTimeRef = useRef(0);

  useEffect(() => {
    const handleCloseFloatingMenus = (e) => {
      // Don't close immediately upon opening (ignores focus-triggered micro-scrolls)
      if (Date.now() - floatingMenuOpenTimeRef.current < 250) return;
      if (e && e.target && e.target.closest && e.target.closest('[data-floating-menu]')) return;

      if (activeFileMenuId || activeSubFileMenuId || activeAuthorityDropdownId) {
        setActiveFileMenuId(null);
        setActiveFileMenuCoords(null);
        setActiveSubFileMenuId(null);
        setActiveSubFileMenuCoords(null);
        setActiveAuthorityDropdownId(null);
        setActiveAuthorityDropdownCoords(null);
      }
    };

    const handlePointerDownOutside = (e) => {
      // If clicking inside a floating menu or on a menu trigger button, let that button's onClick handle it
      if (e.target && e.target.closest && (e.target.closest('[data-floating-menu]') || e.target.closest('[data-menu-trigger]'))) {
        return;
      }
      if (activeFileMenuId || activeSubFileMenuId || activeAuthorityDropdownId || activeFolderMenuId) {
        setActiveFileMenuId(null);
        setActiveFileMenuCoords(null);
        setActiveSubFileMenuId(null);
        setActiveSubFileMenuCoords(null);
        setActiveFolderMenuId(null);
        setActiveAuthorityDropdownId(null);
        setActiveAuthorityDropdownCoords(null);
      }
    };

    window.addEventListener('scroll', handleCloseFloatingMenus, true);
    window.addEventListener('resize', handleCloseFloatingMenus);
    document.addEventListener('pointerdown', handlePointerDownOutside);
    return () => {
      window.removeEventListener('scroll', handleCloseFloatingMenus, true);
      window.removeEventListener('resize', handleCloseFloatingMenus);
      document.removeEventListener('pointerdown', handlePointerDownOutside);
    };
  }, [activeFileMenuId, activeSubFileMenuId, activeAuthorityDropdownId, activeFolderMenuId]);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renameFileId, setRenameFileId] = useState(null);
  const [renameFileNameInput, setRenameFileNameInput] = useState('');
  const [renameFileSaving, setRenameFileSaving] = useState(false);

  // Folder Rename Modal State
  const [showRenameFolderModal, setShowRenameFolderModal] = useState(false);
  const [renameFolderId, setRenameFolderId] = useState(null);
  const [renameFolderNameInput, setRenameFolderNameInput] = useState('');
  const [renameFolderSaving, setRenameFolderSaving] = useState(false);

  // Remark Modal State
  const [showRemarkModal, setShowRemarkModal] = useState(false);
  const [selectedDocForRemark, setSelectedDocForRemark] = useState(null);
  const [remarkText, setRemarkText] = useState('');
  const [remarkFile, setRemarkFile] = useState(null);
  const [remarkSaving, setRemarkSaving] = useState(false);
  const remarkFileInputRef = useRef(null);
  const [selectedParentForSubRemark, setSelectedParentForSubRemark] = useState(null);
  const [selectedSubDocForRemark, setSelectedSubDocForRemark] = useState(null);

  // Sub-Document / Revision Upload Modal State
  const [showSubDocModal, setShowSubDocModal] = useState(false);
  const [selectedParentDoc, setSelectedParentDoc] = useState(null);
  const [subDocTitleInput, setSubDocTitleInput] = useState('');
  const [subDocFileInput, setSubDocFileInput] = useState(null);
  const [subDocSaving, setSubDocSaving] = useState(false);
  const [expandedSubDocMap, setExpandedSubDocMap] = useState({});

  const handleUploadSubDocument = async (e) => {
    e.preventDefault();
    if (!subDocFileInput) {
      alert('Please select a file to upload');
      return;
    }
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !selectedParentDoc) return;

    setSubDocSaving(true);
    try {
      const formData = new FormData();
      formData.append('file', subDocFileInput);
      if (subDocTitleInput.trim()) {
        formData.append('name', subDocTitleInput.trim());
      }
      if (currentUser) {
        formData.append('uploadedByName', currentUser.name || currentUser.userId || currentUser.email || 'coordination.mmrcl');
      }

      const res = await generalDocsAPI.uploadSubDocument(apiSec, selectedParentDoc._id, formData);
      if (res.success) {
        setExpandedSubDocMap(prev => ({ ...prev, [selectedParentDoc._id]: true }));
        setShowSubDocModal(false);
        setSelectedParentDoc(null);
        setSubDocTitleInput('');
        setSubDocFileInput(null);
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to upload sub-document');
    } finally {
      setSubDocSaving(false);
    }
  };

  // Sub-Document menu, rename & delete state
  const [renameSubDocModal, setRenameSubDocModal] = useState(false);
  const [selectedParentForSubRename, setSelectedParentForSubRename] = useState(null);
  const [selectedSubDocForRename, setSelectedSubDocForRename] = useState(null);
  const [subRenameNameInput, setSubRenameNameInput] = useState('');

  const handleDownloadGeneralSubDoc = (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !subDoc._id || !parentDoc._id) return;
    const url = generalDocsAPI.getSubDocDownloadUrl(apiSec, parentDoc._id, subDoc._id);
    handleDownloadSecureFile(url, subDoc.originalName || subDoc.name || 'download');
  };

  const canUserApprove = (user, authority) => {
    if (!user || !authority) return false;
    const authList = authority.split(',').map(a => a.trim().toUpperCase());
    const userName = (user.name || '').toUpperCase();
    const userId = (user.userId || '').toUpperCase();
    const userOrg = (user.organization || '').toUpperCase();
    const userRole = (user.role || '').toUpperCase();

    if (userRole.includes('ADMIN') || userId === 'ADMIN' || userId === 'NECPL' || userOrg.includes('NECPL')) return true;

    return authList.some(authUpper => {
      if (authUpper.includes('KULKARNI') || authUpper.includes('MADHAVESH')) {
        return userName.includes('PMC') || userName.includes('MADHAVESH') || userName.includes('KULKARNI') || userOrg.includes('PMC') || userId.includes('PMC');
      }
      if (authUpper.includes('VISHWAS') || authUpper.includes('AJNALKAR')) {
        return userName.includes('VISHWAS') || userName.includes('AJNALKAR') || userOrg.includes('MMRCL') || userId.includes('MMRCL');
      }
      if (authUpper.includes('AASIM') || authUpper.includes('SULAIMAN')) {
        return userName.includes('AASIM') || userName.includes('SULAIMAN') || userOrg.includes('MMRCL') || userId.includes('MMRCL');
      }
      if (authUpper.includes('PATIL') || authUpper.includes('RAJESH')) {
        return userName.includes('RAJESH') || userName.includes('PATIL') || userOrg.includes('MMRCL') || userId.includes('MMRCL');
      }
      if (authUpper.includes('SACHIN') || authUpper.includes('AHER')) {
        return userName.includes('SACHIN') || userName.includes('AHER') || userOrg.includes('MMRCL') || userId.includes('MMRCL');
      }
      if (authUpper.includes('PRIYADARSHINI') || authUpper.includes('AGRAWAL') || authUpper.includes('ARCHITECT')) {
        return userName.includes('PRIYADARSHINI') || userName.includes('AGRAWAL') || userOrg.includes('ARCHITECT') || userId.includes('ARCH');
      }
      if (authUpper.includes('VIKRANT') || authUpper.includes('TEWATHIA')) {
        return userName.includes('VIKRANT') || userName.includes('TEWATHIA') || userOrg.includes('MMRCL') || userId.includes('MMRCL');
      }
      return (
        userName.includes(authUpper) ||
        userId.includes(authUpper) ||
        userOrg.includes(authUpper) ||
        userRole.includes(authUpper)
      );
    });
  };

  const handleUpdateApprovalAuthority = async (doc, authority) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !doc._id) return;
    try {
      await generalDocsAPI.updateApprovalAuthority(apiSec, doc._id, authority);
    } catch (err) {
      console.error('Failed to update approval authority:', err);
    }
  };

  const handleApproveDocument = async (doc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !doc._id) return;
    try {
      const res = await generalDocsAPI.approveDocument(apiSec, doc._id);
      if (res.success && res.data) {
        setTenderDocs(prevDocs => prevDocs.map(d => d._id === doc._id ? res.data : d));
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve document');
    }
  };

  const handleUpdateSubDocApprovalAuthority = async (parentDoc, subDoc, authority) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !parentDoc._id || !subDoc._id) return;
    try {
      await generalDocsAPI.updateSubDocApprovalAuthority(apiSec, parentDoc._id, subDoc._id, authority);
    } catch (err) {
      console.error('Failed to update sub-document approval authority:', err);
    }
  };

  const handleApproveSubDocument = async (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !parentDoc._id || !subDoc._id) return;
    try {
      const res = await generalDocsAPI.approveSubDocument(apiSec, parentDoc._id, subDoc._id);
      if (res.success && res.data) {
        setTenderDocs(prevDocs => prevDocs.map(d => d._id === parentDoc._id ? res.data : d));
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve sub-document');
    }
  };

  const handleNecplRequestRemoveNc = async (doc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !doc._id) return;
    const requesterName = currentUser?.name || currentUser?.userId || 'NECPL';
    const nowIso = new Date().toISOString();

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === doc._id) {
        return {
          ...d,
          ncRequested: true,
          ncRequestedBy: requesterName,
          ncRequestedAt: nowIso,
          ncStatus: 'NC Pending'
        };
      }
      return d;
    }));

    try {
      localStorage.setItem(`pmis_ncr_${doc._id}`, JSON.stringify({
        ncRequested: true,
        ncRequestedBy: requesterName,
        ncRequestedAt: nowIso,
        ncStatus: 'NC Pending'
      }));
      await generalDocsAPI.requestRemoveNc(apiSec, doc._id);
    } catch (err) {
      console.warn('Backend custom endpoint notice:', err?.message || err);
    }
    await fetchGeneralDocs();
  };

  const handleApproveCompliance = async (doc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !doc._id) return;
    const approverName = currentUser?.name || currentUser?.userId || 'PMC';
    const nowIso = new Date().toISOString();

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === doc._id) {
        return {
          ...d,
          ncRequested: true,
          ncApprovedCompliance: true,
          ncApprovedBy: approverName,
          ncApprovedAt: nowIso,
          ncStatus: 'NC Removed',
          approvalStatus: 'Approved'
        };
      }
      return d;
    }));

    try {
      localStorage.setItem(`pmis_ncr_${doc._id}`, JSON.stringify({
        ncRequested: true,
        ncApprovedCompliance: true,
        ncApprovedBy: approverName,
        ncApprovedAt: nowIso,
        ncStatus: 'NC Removed',
        approvalStatus: 'Approved'
      }));
      try {
        await generalDocsAPI.approveComplianceNc(apiSec, doc._id);
      } catch (e1) {
        try {
          await generalDocsAPI.approveDocument(apiSec, doc._id);
        } catch (e2) {}
      }
    } catch (err) {
      console.warn('Backend custom endpoint notice:', err?.message || err);
    }
    await fetchGeneralDocs();
  };

  const handleResetNc = async (doc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !doc._id) return;

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === doc._id) {
        return {
          ...d,
          ncRequested: false,
          ncRequestedBy: '',
          ncRequestedAt: null,
          ncApprovedCompliance: false,
          ncApprovedBy: '',
          ncApprovedAt: null,
          ncStatus: 'NC Pending',
          approvalStatus: 'Pending'
        };
      }
      return d;
    }));

    try {
      localStorage.removeItem(`pmis_ncr_${doc._id}`);
    } catch (err) {
      console.warn('Error clearing localStorage for NCR:', err);
    }
    await fetchGeneralDocs();
  };

  const handleNecplRequestRemoveSubDocNc = async (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !parentDoc._id || !subDoc._id) return;
    const requesterName = currentUser?.name || currentUser?.userId || 'NECPL';
    const nowIso = new Date().toISOString();

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === parentDoc._id && d.subDocuments) {
        return {
          ...d,
          subDocuments: d.subDocuments.map(s => {
            if (s._id === subDoc._id) {
              return {
                ...s,
                ncRequested: true,
                ncRequestedBy: requesterName,
                ncRequestedAt: nowIso,
                ncStatus: 'NC Pending'
              };
            }
            return s;
          })
        };
      }
      return d;
    }));

    try {
      localStorage.setItem(`pmis_ncr_sub_${subDoc._id}`, JSON.stringify({
        ncRequested: true,
        ncRequestedBy: requesterName,
        ncRequestedAt: nowIso,
        ncStatus: 'NC Pending'
      }));
      await generalDocsAPI.requestRemoveSubDocNc(apiSec, parentDoc._id, subDoc._id);
    } catch (err) {
      console.warn('Backend custom endpoint notice:', err?.message || err);
    }
    await fetchGeneralDocs();
  };

  const handleApproveComplianceSubDoc = async (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !parentDoc._id || !subDoc._id) return;
    const approverName = currentUser?.name || currentUser?.userId || 'PMC';
    const nowIso = new Date().toISOString();

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === parentDoc._id && d.subDocuments) {
        return {
          ...d,
          subDocuments: d.subDocuments.map(s => {
            if (s._id === subDoc._id) {
              return {
                ...s,
                ncRequested: true,
                ncApprovedCompliance: true,
                ncApprovedBy: approverName,
                ncApprovedAt: nowIso,
                ncStatus: 'NC Removed',
                approvalStatus: 'Approved'
              };
            }
            return s;
          })
        };
      }
      return d;
    }));

    try {
      localStorage.setItem(`pmis_ncr_sub_${subDoc._id}`, JSON.stringify({
        ncRequested: true,
        ncApprovedCompliance: true,
        ncApprovedBy: approverName,
        ncApprovedAt: nowIso,
        ncStatus: 'NC Removed',
        approvalStatus: 'Approved'
      }));
      try {
        await generalDocsAPI.approveComplianceSubDocNc(apiSec, parentDoc._id, subDoc._id);
      } catch (e1) {
        try {
          await generalDocsAPI.approveSubDocument(apiSec, parentDoc._id, subDoc._id);
        } catch (e2) {}
      }
    } catch (err) {
      console.warn('Backend custom endpoint notice:', err?.message || err);
    }
    await fetchGeneralDocs();
  };

  const handleResetSubDocNc = async (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec || !parentDoc._id || !subDoc._id) return;

    setTenderDocs(prevDocs => prevDocs.map(d => {
      if (d._id === parentDoc._id && d.subDocuments) {
        return {
          ...d,
          subDocuments: d.subDocuments.map(s => {
            if (s._id === subDoc._id) {
              return {
                ...s,
                ncRequested: false,
                ncRequestedBy: '',
                ncRequestedAt: null,
                ncApprovedCompliance: false,
                ncApprovedBy: '',
                ncApprovedAt: null,
                ncStatus: 'NC Pending',
                approvalStatus: 'Pending'
              };
            }
            return s;
          })
        };
      }
      return d;
    }));

    try {
      localStorage.removeItem(`pmis_ncr_sub_${subDoc._id}`);
    } catch (err) {
      console.warn('Error clearing localStorage for subDoc NCR:', err);
    }
    await fetchGeneralDocs();
  };

  useEffect(() => {
    const handleGlobalClick = (e) => {
      if (e && e.target && e.target.closest && e.target.closest('[data-authority-dropdown]')) {
        return;
      }
      setActiveAuthorityDropdownId(null);
      setActiveAuthorityDropdownCoords(null);
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const renderAuthorityDropdown = (item, isSubDoc = false, parentDoc = null) => {
    const currentVal = item.approvalAuthority || '';
    const currentArray = currentVal ? currentVal.split(',').map(a => a.trim()).filter(Boolean) : [];
    const dropdownId = isSubDoc ? `${parentDoc._id}-${item._id}` : item._id;
    const isOpen = activeAuthorityDropdownId === dropdownId;

    let options = [
      { label: 'None (Default Approved)', value: '' },
      { label: 'PMC - Mr. Madhavesh Kulkarni', value: 'PMC - Mr. Madhavesh Kulkarni' }
    ];

    if (['Site Monitoring & Control', 'Project Monitoring & Control', 'Quality Management', 'Environment, Health, and Safety (EHS)'].includes(activeSection)) {
      options = [
        { label: 'None (Default Approved)', value: '' },
        { label: 'PMC - Mr. Madhavesh Kulkarni', value: 'PMC - Mr. Madhavesh Kulkarni' }
      ];
    } else if (activeSection === 'RFI') {
      options = [
        { label: 'None (Default Approved)', value: '' },
        { label: 'Architect - Ar. Priyadarshini Agrawal', value: 'Architect - Ar. Priyadarshini Agrawal' },
        { label: 'PMC - Mr. Madhavesh Kulkarni', value: 'PMC - Mr. Madhavesh Kulkarni' }
      ];
    } else if (activeSection === 'MEP' || activeSection === 'MEP & IT') {
      options = [
        { label: 'None (Default Approved)', value: '' },
        { label: 'PMC - Mr. Madhavesh Kulkarni', value: 'PMC - Mr. Madhavesh Kulkarni' }
      ];
    } else if (activeSection === 'Project Drawings') {
      options = [
        { label: 'None (Default Approved)', value: '' },
        { label: 'Architect - Ar. Priyadarshini Agrawal', value: 'Architect - Ar. Priyadarshini Agrawal' },
        { label: 'PMC - Mr. Madhavesh Kulkarni', value: 'PMC - Mr. Madhavesh Kulkarni' }
      ];
    }

    const handleSelectOption = async (optValue) => {
      let nextArray = [];
      if (!optValue) {
        nextArray = [];
      } else {
        if (currentArray.includes(optValue)) {
          nextArray = currentArray.filter(a => a !== optValue);
        } else {
          nextArray = [...currentArray, optValue];
        }
      }

      const order = [
        'Architect - Ar. Priyadarshini Agrawal',
        'PMC - Mr. Madhavesh Kulkarni',
        'PMC'
      ];
      nextArray.sort((a, b) => order.indexOf(a) - order.indexOf(b));

      const newVal = nextArray.join(', ');

      // Optimistic instant local state update for 0ms smooth toggle
      setTenderDocs(prevDocs => prevDocs.map(d => {
        if (d._id === item._id) {
          return {
            ...d,
            approvalAuthority: newVal,
            approvalStatus: newVal ? 'Unapproved' : 'Approved',
            approvedBy: ''
          };
        }
        if (parentDoc && d._id === parentDoc._id && d.subDocuments) {
          return {
            ...d,
            subDocuments: d.subDocuments.map(sub =>
              sub._id === item._id
                ? {
                  ...sub,
                  approvalAuthority: newVal,
                  approvalStatus: newVal ? 'Unapproved' : 'Approved',
                  approvedBy: ''
                }
                : sub
            )
          };
        }
        return d;
      }));

      // Background silent API sync
      if (isSubDoc) {
        handleUpdateSubDocApprovalAuthority(parentDoc, item, newVal);
      } else {
        handleUpdateApprovalAuthority(item, newVal);
      }
    };

    return (
      <div className="relative inline-block text-left" data-authority-dropdown="true">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (isOpen) {
              setActiveAuthorityDropdownId(null);
              setActiveAuthorityDropdownCoords(null);
            } else {
              const rect = e.currentTarget.getBoundingClientRect();
              const spaceBelow = window.innerHeight - rect.bottom;
              const spaceAbove = rect.top;
              const estimatedMenuHeight = Math.min(320, options.length * 38 + 52);
              const openUp = spaceBelow < estimatedMenuHeight && spaceAbove > spaceBelow;

              const top = openUp
                ? Math.max(10, rect.top - estimatedMenuHeight - 4)
                : Math.min(window.innerHeight - estimatedMenuHeight - 10, rect.bottom + 4);

              let right = window.innerWidth - rect.right;
              if (right + 288 > window.innerWidth) right = 10;
              if (right < 10) right = 10;

              setActiveAuthorityDropdownCoords({
                top,
                right,
                openUp,
                maxHeight: Math.max(200, Math.min(380, openUp ? spaceAbove - 20 : spaceBelow - 20))
              });
              setActiveAuthorityDropdownId(dropdownId);
              setActiveFileMenuId(null);
              setActiveFileMenuCoords(null);
              setActiveSubFileMenuId(null);
              setActiveSubFileMenuCoords(null);
              setActiveFolderMenuId(null);
            }
          }}
          data-menu-trigger="true"
          onMouseDown={(e) => e.stopPropagation()}
          className="inline-flex justify-between items-center w-full px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition shadow-sm cursor-pointer min-w-[140px] max-w-[220px]"
        >
          <span className={`truncate ${currentVal ? 'text-sky-700 font-bold' : 'text-slate-400'}`} title={currentVal || 'Assign Auth'}>
            {currentVal || 'Assign Auth'}
          </span>
          <ChevronDown className={`ml-1 h-3.5 w-3.5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-sky-600' : ''}`} />
        </button>

        {isOpen && activeAuthorityDropdownCoords && createPortal(
          <div
            data-authority-dropdown="true"
            data-floating-menu="true"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: `${activeAuthorityDropdownCoords.top}px`,
              right: `${activeAuthorityDropdownCoords.right}px`,
              zIndex: 999999,
              maxHeight: `${activeAuthorityDropdownCoords.maxHeight}px`
            }}
            className="w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 space-y-1 text-left animate-fade-in overflow-y-auto custom-scrollbar ring-1 ring-slate-900/10"
          >
            <div className="px-3 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1 flex items-center justify-between">
              <span>Select Authorities (Multi-select)</span>
              {currentArray.length > 0 && (
                <span className="text-[9px] font-bold text-sky-700 bg-sky-100 px-1.5 py-0.5 rounded-full">
                  {currentArray.length} Selected
                </span>
              )}
            </div>
            {options.map((opt) => {
              const isSelected = !opt.value
                ? currentArray.length === 0
                : currentArray.includes(opt.value);

              return (
                <button
                  key={opt.value || 'none'}
                  type="button"
                  onClick={() => handleSelectOption(opt.value)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer select-none ${isSelected
                    ? 'bg-sky-50 text-sky-700 font-bold border border-sky-100 shadow-2xs'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                    }`}
                >
                  <span className="flex-1 text-left whitespace-nowrap truncate">{opt.label}</span>
                  <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 ml-2">
                    {isSelected && (
                      <Check className="h-4 w-4 text-sky-600 stroke-[2.5]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>,
          document.body
        )}
      </div>
    );
  };

  const renderNcrColumns = (item, isSubDoc = false, parentDoc = null) => {
    const isApproved = Boolean(item.ncStatus === 'NC Removed' || item.approvalStatus === 'Approved' || item.ncApprovedCompliance);
    const isRequested = Boolean(item.ncRequested || isApproved);
    const requestedBy = item.ncRequestedBy || 'NECPL';
    const approvedBy = item.ncApprovedBy || item.approvedBy || 'PMC';

    const isAdmin = Boolean(currentUser && (currentUser.role === 'Admin' || currentUser.isAdmin));

    return (
      <React.Fragment key={`ncr-cols-${item._id || Math.random()}`}>
        {/* Column 2: NECPL Request to Remove NC */}
        <td className="px-3 py-3 text-center whitespace-nowrap">
          {isApproved ? (
            <div className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 font-semibold text-xs shadow-2xs">
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Requested by {requestedBy}</span>
            </div>
          ) : isRequested ? (
            <div className="inline-flex flex-col items-center justify-center px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200 shadow-2xs">
              <div className="inline-flex items-center text-sky-800 font-bold text-xs whitespace-nowrap">
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-sky-600 flex-shrink-0" />
                <span>Requested by {requestedBy}</span>
              </div>
              {item.ncRequestedAt && (
                <span className="text-[10px] text-sky-600 font-medium mt-0.5">
                  {new Date(item.ncRequestedAt).toLocaleDateString()} {new Date(item.ncRequestedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                if (isSubDoc) await handleNecplRequestRemoveSubDocNc(parentDoc, item);
                else await handleNecplRequestRemoveNc(item);
              }}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-xs hover:shadow transition-all duration-150 cursor-pointer active:scale-95 whitespace-nowrap group"
              title="Click after rectifying work on site to request removal of NC"
            >
              <Send className="mr-1.5 h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              <span>NECPL Request to Remove NC</span>
            </button>
          )}
        </td>

        {/* Column 3: Approve Compliance */}
        <td className="px-3 py-3 text-center whitespace-nowrap">
          {isApproved ? (
            <div className="inline-flex flex-col items-center justify-center px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 shadow-2xs">
              <div className="inline-flex items-center text-emerald-800 font-bold text-xs whitespace-nowrap">
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                <span>Approved by {approvedBy}</span>
              </div>
              {item.ncApprovedAt && (
                <span className="text-[10px] text-emerald-600 font-medium mt-0.5">
                  {new Date(item.ncApprovedAt).toLocaleDateString()} {new Date(item.ncApprovedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>
          ) : isRequested ? (
            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                if (isSubDoc) await handleApproveComplianceSubDoc(parentDoc, item);
                else await handleApproveCompliance(item);
              }}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-xs hover:shadow transition-all duration-150 cursor-pointer active:scale-95 whitespace-nowrap animate-pulse group"
              title="Verify rectification is proper and approve compliance"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 group-hover:scale-110 transition-transform" />
              <span>Approve Compliance</span>
            </button>
          ) : isAdmin ? (
            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                if (isSubDoc) await handleApproveComplianceSubDoc(parentDoc, item);
                else await handleApproveCompliance(item);
              }}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer whitespace-nowrap"
              title="Admin Quick Approve Compliance"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600" />
              <span>Approve Compliance</span>
            </button>
          ) : (
            <div
              className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-400 font-medium text-xs whitespace-nowrap cursor-not-allowed"
              title="Awaiting NECPL to submit Request to Remove NC first"
            >
              <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
              <span>Awaiting Request</span>
            </div>
          )}
        </td>

        {/* Column 4: NC Remove & NC Pending */}
        <td className="px-3 py-3 text-center whitespace-nowrap">
          <div className="flex items-center justify-center">
            {isApproved ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs whitespace-nowrap animate-fade-in">
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                NC Removed
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs whitespace-nowrap">
                <Clock className="mr-1.5 h-3.5 w-3.5 text-amber-600 flex-shrink-0" />
                NC Pending
              </span>
            )}
          </div>
        </td>
      </React.Fragment>
    );
  };

  const renderApprovalColumn = (item, isSubDoc = false, parentDoc = null) => {
    const authority = item.approvalAuthority || '';
    const status = item.approvalStatus;
    const approvedBy = item.approvedBy || '';

    // 1. Default state if no authority is assigned
    if (!authority) {
      return (
        <div className="inline-flex items-center text-amber-700 font-semibold text-xs whitespace-nowrap">
          <Clock className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
          <span>Yet To Be Approved</span>
        </div>
      );
    }

    // Special 3-Stage Sequential Flow for RFI (Architect -> PMC -> Final MMRCL Officers)
    if (activeSection === 'RFI') {
      const authList = authority.split(',').map(a => a.trim()).filter(Boolean);
      const approvedList = approvedBy ? approvedBy.split(',').map(a => a.trim()).filter(Boolean) : [];

      const hasArchitectAssigned = authList.some(a => a.includes('Architect') || a.includes('Agrawal') || a.includes('Priyadarshini'));
      const hasArchitectApproved = approvedList.some(a => a.includes('Architect') || a.includes('Agrawal') || a.includes('Priyadarshini'));

      const hasPmcAssigned = authList.some(a => a.includes('PMC'));
      const hasPmcApproved = approvedList.some(a => a.includes('PMC'));

      const approvedFinalMmrclOfficer = approvedList.find(a => a.includes('MMRCL'));

      return (
        <div className="flex flex-col items-center justify-center space-y-1 py-1">
          {authList.map((auth) => {
            const isArchitect = auth.includes('Architect') || auth.includes('Agrawal') || auth.includes('Priyadarshini');
            const isPmc = auth.includes('PMC');
            const isFinalMmrcl = auth.includes('MMRCL');

            const isThisApproved = approvedList.includes(auth);

            // 1. If this exact authority item is approved
            if (isThisApproved) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-emerald-600 font-bold text-xs whitespace-nowrap"
                >
                  <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span>Approved By {auth}</span>
                </div>
              );
            }

            // 2. If it's a final MMRCL officer and ANOTHER final MMRCL officer has already approved
            if (isFinalMmrcl && approvedFinalMmrclOfficer) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap"
                  title={`Approved by ${approvedFinalMmrclOfficer}`}
                >
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                  <span>Completed ({approvedFinalMmrclOfficer})</span>
                </div>
              );
            }

            // 3. Stage 1: Architect
            if (isArchitect) {
              const canApproveArch = canUserApprove(currentUser, auth);
              if (canApproveArch) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 4. Stage 2: PMC
            if (isPmc) {
              if (hasArchitectAssigned && !hasArchitectApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="Architect must approve first before PMC can approve">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Architect)</span>
                  </div>
                );
              }
              const canApprovePmc = canUserApprove(currentUser, auth);
              if (canApprovePmc) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 5. Stage 3: Final MMRCL Officers (Md Aasim, Rajesh Patil, Sachin Aher)
            if (isFinalMmrcl) {
              if (hasArchitectAssigned && !hasArchitectApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="Architect must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Architect)</span>
                  </div>
                );
              }
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }

              const canApproveFinalMmrcl = canUserApprove(currentUser, auth);
              if (canApproveFinalMmrcl) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }

              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            return null;
          })}
        </div>
      );
    }

    // Special Sequential Flow for MEP (PMC -> Dr. Vishwas Ajnalkar -> Final MMRCL Officers)
    if (activeSection === 'MEP' || activeSection === 'MEP & IT') {
      const authList = authority.split(',').map(a => a.trim()).filter(Boolean);
      const approvedList = approvedBy ? approvedBy.split(',').map(a => a.trim()).filter(Boolean) : [];

      const hasPmcAssigned = authList.some(a => a.includes('PMC'));
      const hasPmcApproved = approvedList.some(a => a.includes('PMC'));

      const hasVishwasAssigned = authList.some(a => a.includes('Vishwas') || a.includes('Ajnalkar'));
      const hasVishwasApproved = approvedList.some(a => a.includes('Vishwas') || a.includes('Ajnalkar'));

      const approvedFinalMmrclOfficer = approvedList.find(a => a.includes('MMRCL') && !a.includes('Vishwas') && !a.includes('Ajnalkar'));

      return (
        <div className="flex flex-col items-center justify-center space-y-1 py-1">
          {authList.map((auth) => {
            const isPmc = auth.includes('PMC');
            const isVishwas = auth.includes('Vishwas') || auth.includes('Ajnalkar');
            const isFinalMmrcl = auth.includes('MMRCL') && !isVishwas;

            const isThisApproved = approvedList.includes(auth);

            // 1. If this exact authority item is approved
            if (isThisApproved) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-emerald-600 font-bold text-xs whitespace-nowrap"
                >
                  <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span>Approved By {auth}</span>
                </div>
              );
            }

            // 2. If it's a final MMRCL officer and ANOTHER final MMRCL officer has already approved
            if (isFinalMmrcl && approvedFinalMmrclOfficer) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap"
                  title={`Approved by ${approvedFinalMmrclOfficer}`}
                >
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                  <span>Completed ({approvedFinalMmrclOfficer})</span>
                </div>
              );
            }

            // 3. Stage 1: PMC
            if (isPmc) {
              const canApprovePmc = canUserApprove(currentUser, auth);
              if (canApprovePmc) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 4. Stage 2: MMRCL Dr. Vishwas Ajnalkar
            if (isVishwas) {
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first before MMRCL - Dr. Vishwas Ajnalkar can approve">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }
              const canApproveVishwas = canUserApprove(currentUser, auth);
              if (canApproveVishwas) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 5. Stage 3: Final MMRCL Officers (Md Aasim, Rajesh Patil, Sachin Aher)
            if (isFinalMmrcl) {
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }
              if (hasVishwasAssigned && !hasVishwasApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="MMRCL - Dr. Vishwas Ajnalkar must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Dr. Vishwas Ajnalkar)</span>
                  </div>
                );
              }

              const canApproveFinalMmrcl = canUserApprove(currentUser, auth);
              if (canApproveFinalMmrcl) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }

              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            return null;
          })}
        </div>
      );
    }

    // Special 2-Stage Sequential Flow for Site Monitoring & Control / Project Monitoring & Control, Quality Management, Environment, Health, and Safety (EHS)
    if (['Site Monitoring & Control', 'Project Monitoring & Control', 'Quality Management', 'Environment, Health, and Safety (EHS)'].includes(activeSection)) {
      const authList = authority.split(',').map(a => a.trim()).filter(Boolean);
      const approvedList = approvedBy ? approvedBy.split(',').map(a => a.trim()).filter(Boolean) : [];

      const hasPmcAssigned = authList.some(a => a.includes('PMC'));
      const hasPmcApproved = approvedList.some(a => a.includes('PMC'));

      const approvedMmrclOfficer = approvedList.find(a => a.includes('MMRCL'));

      return (
        <div className="flex flex-col items-center justify-center space-y-1 py-1">
          {authList.map((auth) => {
            const isPmc = auth.includes('PMC');
            const isMmrcl = auth.includes('MMRCL');
            const isThisApproved = approvedList.includes(auth);

            // 1. If this exact authority item is approved
            if (isThisApproved) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-emerald-600 font-bold text-xs whitespace-nowrap"
                >
                  <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span>Approved By {auth}</span>
                </div>
              );
            }

            // 2. If it's an MMRCL officer and ANOTHER MMRCL officer has already approved
            if (isMmrcl && approvedMmrclOfficer) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap"
                  title={`Approved by ${approvedMmrclOfficer}`}
                >
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                  <span>Completed ({approvedMmrclOfficer})</span>
                </div>
              );
            }

            // 3. PMC Stage
            if (isPmc) {
              const canApprovePmc = canUserApprove(currentUser, auth);
              if (canApprovePmc) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 4. MMRCL Stage (Requires PMC approval first if PMC is assigned)
            if (isMmrcl) {
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first before MMRCL can approve">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }

              const canApproveMmrcl = canUserApprove(currentUser, auth);
              if (canApproveMmrcl) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }

              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            return null;
          })}
        </div>
      );
    }

    // Special Sequential Flow for Project Drawings
    if (activeSection === 'Project Drawings') {
      const authList = authority.split(',').map(a => a.trim()).filter(Boolean);
      const approvedList = approvedBy ? approvedBy.split(',').map(a => a.trim()).filter(Boolean) : [];

      const hasArchitectAssigned = authList.some(a => a.includes('Architect') || a.includes('Agrawal') || a.includes('Priyadarshini'));
      const hasArchitectApproved = approvedList.some(a => a.includes('Architect') || a.includes('Agrawal') || a.includes('Priyadarshini'));

      const hasPmcAssigned = authList.some(a => a.includes('PMC'));
      const hasPmcApproved = approvedList.some(a => a.includes('PMC'));

      const hasVikrantAssigned = authList.some(a => a.includes('Vikrant') || a.includes('Tewathia'));
      const hasVikrantApproved = approvedList.some(a => a.includes('Vikrant') || a.includes('Tewathia'));

      const approvedFinalMmrclOfficer = approvedList.find(a => a.includes('MMRCL') && !a.includes('Vikrant') && !a.includes('Tewathia'));

      return (
        <div className="flex flex-col items-center justify-center space-y-1 py-1">
          {authList.map((auth) => {
            const isArchitect = auth.includes('Architect') || auth.includes('Agrawal') || auth.includes('Priyadarshini');
            const isPmc = auth.includes('PMC');
            const isVikrant = auth.includes('Vikrant') || auth.includes('Tewathia');
            const isFinalMmrcl = auth.includes('MMRCL') && !isVikrant;

            const isThisApproved = approvedList.includes(auth);

            // 1. If this exact authority item is approved
            if (isThisApproved) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-emerald-600 font-bold text-xs whitespace-nowrap"
                >
                  <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span>Approved By {auth}</span>
                </div>
              );
            }

            // 2. If it's a final MMRCL officer and ANOTHER final MMRCL officer has already approved
            if (isFinalMmrcl && approvedFinalMmrclOfficer) {
              return (
                <div
                  key={auth}
                  className="inline-flex items-center text-emerald-600/80 font-semibold text-xs whitespace-nowrap"
                >
                  <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span>Approved (Via {approvedFinalMmrclOfficer})</span>
                </div>
              );
            }

            // 3. Stage 1: Architect
            if (isArchitect) {
              const canApproveArch = canUserApprove(currentUser, auth);
              if (canApproveArch) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 4. Stage 2: PMC
            if (isPmc) {
              if (hasArchitectAssigned && !hasArchitectApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="Architect must approve first before PMC can approve">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Architect)</span>
                  </div>
                );
              }
              const canApprovePmc = canUserApprove(currentUser, auth);
              if (canApprovePmc) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 5. Stage 3: MMRCL Mr Vikrant Tewathia
            if (isVikrant) {
              if (hasArchitectAssigned && !hasArchitectApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="Architect must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Architect)</span>
                  </div>
                );
              }
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first before MMRCL - Mr Vikrant Tewathia can approve">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }
              const canApproveVikrant = canUserApprove(currentUser, auth);
              if (canApproveVikrant) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }
              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            // 6. Stage 4: Final MMRCL Officers (Md Aasim, Rajesh Patil, Sachin Aher)
            if (isFinalMmrcl) {
              if (hasArchitectAssigned && !hasArchitectApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="Architect must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Architect)</span>
                  </div>
                );
              }
              if (hasPmcAssigned && !hasPmcApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="PMC must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting PMC)</span>
                  </div>
                );
              }
              if (hasVikrantAssigned && !hasVikrantApproved) {
                return (
                  <div key={auth} className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap opacity-75 cursor-not-allowed" title="MMRCL - Mr Vikrant Tewathia must approve first">
                    <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                    <span>Pending {auth} (Awaiting Mr Vikrant Tewathia)</span>
                  </div>
                );
              }

              const canApproveFinalMmrcl = canUserApprove(currentUser, auth);
              if (canApproveFinalMmrcl) {
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (isSubDoc) await handleApproveSubDocument(parentDoc, item);
                      else await handleApproveDocument(item);
                    }}
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-bold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                    title={`Click to approve as ${auth}`}
                  >
                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                    <span>Approve (As {auth})</span>
                  </button>
                );
              }

              return (
                <div key={auth} className="inline-flex items-center text-slate-500 font-semibold text-xs whitespace-nowrap">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                  <span>Pending {auth}</span>
                </div>
              );
            }

            return null;
          })}
        </div>
      );
    }

    const authList = authority.split(',').map(a => a.trim()).filter(Boolean);

    return (
      <div className="flex flex-col items-center justify-center space-y-1 py-1">
        {authList.map((auth) => {
          const isThisApproved = Boolean(approvedBy && approvedBy.toString().split(',').map(a => a.trim()).includes(auth));

          if (isThisApproved) {
            const displayApprovedBy = auth === 'PMC' ? 'PMC & Architect' : auth;
            return (
              <div
                key={auth}
                className="inline-flex items-center text-emerald-600 font-semibold text-xs whitespace-nowrap"
              >
                <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Approved By {displayApprovedBy}</span>
              </div>
            );
          }

          const canApproveThis = canUserApprove(currentUser, auth);
          if (canApproveThis) {
            return (
              <button
                key={auth}
                type="button"
                onClick={async (e) => {
                  e.stopPropagation();
                  if (isSubDoc) {
                    await handleApproveSubDocument(parentDoc, item);
                  } else {
                    await handleApproveDocument(item);
                  }
                }}
                className="inline-flex items-center text-amber-700 hover:text-amber-800 font-semibold text-xs transition cursor-pointer hover:underline whitespace-nowrap"
                title={`Click to approve as ${auth}`}
              >
                <CheckCircle2 className="mr-1.5 h-4 w-4 text-amber-600 flex-shrink-0" />
                <span>Approve (As {auth})</span>
              </button>
            );
          }

          return (
            <div
              key={auth}
              className="inline-flex items-center text-slate-400 font-medium text-xs whitespace-nowrap"
              title={`Waiting for ${auth} to approve`}
            >
              <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
              <span>Pending {auth}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const handleDeleteSubDocument = async (parentDocId, subDocId) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;
    try {
      const res = await generalDocsAPI.deleteSubDocument(apiSec, parentDocId, subDocId);
      if (res.success) {
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete sub-document');
    }
  };

  const handleRenameSubDocumentSubmit = async (e) => {
    e.preventDefault();
    if (!subRenameNameInput.trim() || !selectedParentForSubRename || !selectedSubDocForRename) return;
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;
    try {
      const res = await generalDocsAPI.renameSubDocument(apiSec, selectedParentForSubRename._id, selectedSubDocForRename._id, subRenameNameInput.trim());
      if (res.success) {
        setRenameSubDocModal(false);
        setSelectedParentForSubRename(null);
        setSelectedSubDocForRename(null);
        setSubRenameNameInput('');
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to rename sub-document');
    }
  };

  const currentUserId = currentUser ? (currentUser._id || currentUser.id || currentUser.userId || 'user').toString() : '';

  const hasUnreadRemarks = (doc) => {
    if (!doc || !doc.remarks || doc.remarks.length === 0) return false;
    return doc.remarks.some(msg => {
      const authorName = (msg.userName || '').toLowerCase();
      const myName = (currentUser?.name || '').toLowerCase();
      const myUserId = (currentUser?.userId || '').toLowerCase();
      const isAuthor = (msg.user && msg.user.toString() === currentUserId) ||
        (authorName && authorName === myName) ||
        (authorName && authorName === myUserId);
      if (isAuthor) return false;
      if (!msg.readBy) return true;
      return !msg.readBy.includes(currentUserId);
    });
  };

  const getUnreadRemarksCount = (doc) => {
    if (!doc || !doc.remarks || doc.remarks.length === 0) return 0;
    return doc.remarks.filter(msg => {
      const authorName = (msg.userName || '').toLowerCase();
      const myName = (currentUser?.name || '').toLowerCase();
      const myUserId = (currentUser?.userId || '').toLowerCase();
      const isAuthor = (msg.user && msg.user.toString() === currentUserId) ||
        (authorName && authorName === myName) ||
        (authorName && authorName === myUserId);
      if (isAuthor) return false;
      if (!msg.readBy) return true;
      return !msg.readBy.includes(currentUserId);
    }).length;
  };

  const hasUnreadSubDocRemarks = (parentDoc, subDoc) => {
    const target = subDoc || parentDoc;
    if (!target) return false;
    const remarkList = target.remarks && target.remarks.length > 0
      ? target.remarks
      : (target.remark ? [{ text: target.remark, userName: formatUploaderName(target), createdAt: target.uploadedAt }] : []);
    if (!remarkList || remarkList.length === 0) return false;
    return remarkList.some(msg => {
      const authorName = (msg.userName || '').toLowerCase();
      const myName = (currentUser?.name || '').toLowerCase();
      const myUserId = (currentUser?.userId || '').toLowerCase();
      const isAuthor = (msg.user && msg.user.toString() === currentUserId) ||
        (authorName && authorName === myName) ||
        (authorName && authorName === myUserId);
      if (isAuthor) return false;
      if (!msg.readBy) return true;
      return !msg.readBy.includes(currentUserId);
    });
  };

  const getUnreadSubDocRemarksCount = (parentDoc, subDoc) => {
    const target = subDoc || parentDoc;
    if (!target) return 0;
    const remarkList = target.remarks && target.remarks.length > 0
      ? target.remarks
      : (target.remark ? [{ text: target.remark, userName: formatUploaderName(target), createdAt: target.uploadedAt }] : []);
    if (!remarkList || remarkList.length === 0) return 0;
    return remarkList.filter(msg => {
      const authorName = (msg.userName || '').toLowerCase();
      const myName = (currentUser?.name || '').toLowerCase();
      const myUserId = (currentUser?.userId || '').toLowerCase();
      const isAuthor = (msg.user && msg.user.toString() === currentUserId) ||
        (authorName && authorName === myName) ||
        (authorName && authorName === myUserId);
      if (isAuthor) return false;
      if (!msg.readBy) return true;
      return !msg.readBy.includes(currentUserId);
    }).length;
  };

  const handleClearDocumentRemarks = async () => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    if (!window.confirm('Are you sure you want to clear all chat messages for this document?')) return;

    try {
      if (selectedSubDocForRemark && selectedParentForSubRemark) {
        const res = await generalDocsAPI.clearSubDocRemarks(apiSec, selectedParentForSubRemark._id, selectedSubDocForRemark._id);
        if (res.success && res.data) {
          const updatedSub = (res.data.subDocuments || []).find(s => s._id.toString() === selectedSubDocForRemark._id.toString());
          if (updatedSub) setSelectedSubDocForRemark(updatedSub);
          await fetchGeneralDocs();
        }
        return;
      }

      if (selectedDocForRemark) {
        const res = await generalDocsAPI.clearDocumentRemarks(apiSec, selectedDocForRemark._id);
        if (res.success && res.data) {
          setSelectedDocForRemark(res.data);
          await fetchGeneralDocs();
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to clear remarks');
    }
  };

  const handleOpenSubDocRemarkModal = (parentDoc, subDoc, e) => {
    if (e) e.stopPropagation();
    setSelectedDocForRemark(null);
    setSelectedParentForSubRemark(parentDoc);
    setSelectedSubDocForRemark(subDoc);
    setRemarkText('');
    setRemarkFile(null);
    if (remarkFileInputRef.current) {
      remarkFileInputRef.current.value = '';
    }
    setShowRemarkModal(true);

    // Mark remarks as read in background (don't block modal opening)
    const apiSec = getApiSectionName(activeSection);
    if (apiSec && parentDoc._id && subDoc._id) {
      generalDocsAPI.markSubDocRemarksRead(apiSec, parentDoc._id, subDoc._id)
        .then(res => {
          if (res && res.success && res.data) {
            const freshSub = (res.data.subDocuments || []).find(
              s => (s._id || s.id).toString() === (subDoc._id || subDoc.id).toString()
            );
            if (freshSub) setSelectedSubDocForRemark(freshSub);
            fetchGeneralDocs();
          }
        })
        .catch(err => console.error('Failed to mark sub-doc remark read:', err));
    }
  };

  const handleOpenRemarkModal = async (doc) => {
    setSelectedSubDocForRemark(null);
    setSelectedParentForSubRemark(null);
    setSelectedDocForRemark(doc);
    setRemarkText('');
    setRemarkFile(null);
    if (remarkFileInputRef.current) {
      remarkFileInputRef.current.value = '';
    }
    setShowRemarkModal(true);

    const apiSec = getApiSectionName(activeSection);
    if (apiSec && doc._id) {
      const hasOldTestRemarks = doc.remarks && doc.remarks.some(r =>
        (r.text || '').toLowerCase().includes('test') || (r.text || '').toLowerCase().includes('verification')
      );

      if (hasOldTestRemarks) {
        try {
          const clearRes = await generalDocsAPI.clearDocumentRemarks(apiSec, doc._id);
          if (clearRes.success && clearRes.data) {
            setSelectedDocForRemark(clearRes.data);
            await fetchGeneralDocs();
            return;
          }
        } catch (err) {
          console.error('Failed auto clear old test remarks:', err);
        }
      }

      try {
        const res = await generalDocsAPI.markRemarkRead(apiSec, doc._id);
        if (res.success && res.data) {
          setSelectedDocForRemark(res.data);
          await fetchGeneralDocs();
        }
      } catch (err) {
        console.error('Failed to mark remark read:', err);
      }
    }
  };

  const handleDeleteRemark = async (remarkId) => {
    if (!selectedDocForRemark || !remarkId) return;
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    if (!window.confirm('Are you sure you want to delete this remark message?')) return;

    try {
      const res = await generalDocsAPI.deleteRemark(apiSec, selectedDocForRemark._id, remarkId);
      if (res.success && res.data) {
        setSelectedDocForRemark(res.data);
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete remark');
    }
  };

  const handleSaveRemark = async (e) => {
    if (e) e.preventDefault();
    if ((!selectedDocForRemark && !selectedSubDocForRemark) || (!remarkText.trim() && !remarkFile)) return;
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    setRemarkSaving(true);
    try {
      if (selectedSubDocForRemark && selectedParentForSubRemark) {
        let payload;
        if (remarkFile) {
          payload = new FormData();
          if (remarkText.trim()) payload.append('text', remarkText.trim());
          payload.append('attachments', remarkFile);
          payload.append('file', remarkFile);
        } else {
          payload = { text: remarkText.trim() };
        }
        const res = await generalDocsAPI.addSubDocRemark(apiSec, selectedParentForSubRemark._id, selectedSubDocForRemark._id, payload);
        if (res.success) {
          setRemarkText('');
          setRemarkFile(null);
          if (remarkFileInputRef.current) {
            remarkFileInputRef.current.value = '';
          }
          if (res.data) {
            const updatedSub = (res.data.subDocuments || []).find(s => s._id.toString() === selectedSubDocForRemark._id.toString());
            if (updatedSub) setSelectedSubDocForRemark(updatedSub);
          }
          await fetchGeneralDocs();
        }
        return;
      }

      let payload;
      if (remarkFile) {
        payload = new FormData();
        if (remarkText.trim()) payload.append('text', remarkText.trim());
        payload.append('file', remarkFile);
        payload.append('attachments', remarkFile);
      } else {
        payload = { text: remarkText.trim() };
      }

      const res = await generalDocsAPI.updateRemark(apiSec, selectedDocForRemark._id, payload);
      if (res.success) {
        setRemarkText('');
        setRemarkFile(null);
        if (remarkFileInputRef.current) {
          remarkFileInputRef.current.value = '';
        }
        if (res.data) {
          setSelectedDocForRemark(res.data);
        }
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save remark');
    } finally {
      setRemarkSaving(false);
    }
  };

  // Notification & Upload Tracking States
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [allRecentUploads, setAllRecentUploads] = useState([]);

  const fetchAllUploads = async () => {
    if (!currentUser) return;
    try {
      const res = await generalDocsAPI.getAllUploads();
      if (res.success && res.data) {
        setAllRecentUploads(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch all uploads for notifications:', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchAllUploads();
      const timer = setInterval(() => {
        fetchAllUploads();
      }, 8000);
      return () => clearInterval(timer);
    }
  }, [currentUser]);

  const isDocumentUnviewed = (doc) => {
    if (!doc) return false;
    if (!doc.viewedBy || !Array.isArray(doc.viewedBy) || doc.viewedBy.length === 0) return true;
    const userIds = [
      currentUser?._id?.toString(),
      currentUser?.id?.toString(),
      currentUser?.userId?.toString(),
      currentUser?.email?.toString()
    ].filter(Boolean).map(id => id.toLowerCase());

    const hasViewed = doc.viewedBy.some(v => {
      const vStr = (v?._id || v?.id || v || '').toString().toLowerCase();
      return userIds.includes(vStr);
    });
    return !hasViewed;
  };

  const unviewedUploadsCount = allRecentUploads.filter(isDocumentUnviewed).length;

  const handleMarkDocumentViewed = async (doc) => {
    if (!doc || !doc._id) return;
    const secName = doc.section || activeSection;
    const apiSec = getApiSectionName(secName);
    if (!apiSec) return;

    try {
      await generalDocsAPI.markDocumentViewed(apiSec, doc._id);
      fetchGeneralDocs();
      fetchAllUploads();
    } catch (err) {
      console.error('Failed to mark document viewed:', err);
    }
  };

  const handleSelectNotification = async (item) => {
    setShowNotificationPanel(false);
    const targetDoc = item.docRef || item;
    handleMarkDocumentViewed(targetDoc);

    // 1. Navigate to Section if different from activeSection
    const targetSection = item.section;
    if (targetSection && targetSection !== activeSection) {
      setActiveSection(targetSection);
    }

    // 2. Set active Project Structure / Category if present
    if (item.category && item.category !== '-' && item.category !== 'null' && item.category !== item.section) {
      setActiveProjectStructure(item.category);
    }

    // 3. Expand folder in documents register so it is visible
    const folderId = targetDoc.folder || item.folder;
    if (folderId && folderId !== 'Root') {
      setExpandedFoldersMap(prev => ({
        ...prev,
        [folderId]: true
      }));
    }

    // 4. Open preview or remark modal
    if (item.type === 'remark') {
      handleOpenRemarkModal(targetDoc);
    } else {
      handleViewGeneralDoc(targetDoc);
    }
  };

  // File Preview Modal States
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState(null);
  const [previewBlob, setPreviewBlob] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewTextContent, setPreviewTextContent] = useState('');

  // Modals state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedMatrixItem, setSelectedMatrixItem] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDocNumber, setUploadDocNumber] = useState('');
  const [uploadRevision, setUploadRevision] = useState('0');
  const [uploadComments, setUploadComments] = useState('');
  const [uploading, setUploading] = useState(false);

  // Upload Revision State (existing docs)
  const [selectedDocForRevision, setSelectedDocForRevision] = useState(null);

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedDocForReview, setSelectedDocForReview] = useState(null);
  const [reviewStatus, setReviewStatus] = useState('Approved');
  const [reviewComments, setReviewComments] = useState('');

  // Transmit Modal State
  const [showTransmitModal, setShowTransmitModal] = useState(false);
  const [selectedDocForTransmit, setSelectedDocForTransmit] = useState(null);
  const [transmitToRole, setTransmitToRole] = useState("Employer's Office");
  const [transmitComments, setTransmitComments] = useState('');

  // Hard Copy Verification Modal State
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [selectedDocForVerify, setSelectedDocForVerify] = useState(null);
  const [verifyA1, setVerifyA1] = useState(0);
  const [verifyA3, setVerifyA3] = useState(0);
  const [verifyA4, setVerifyA4] = useState(0);

  // Secure Link Share Modal State
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedVersionForShare, setSelectedVersionForShare] = useState(null);
  const [selectedDocForShare, setSelectedDocForShare] = useState(null);
  const [shareExpiresHours, setShareExpiresHours] = useState('24');
  const [sharePasscode, setSharePasscode] = useState('');
  const [generatedShareLink, setGeneratedShareLink] = useState('');

  // Document History Timeline Modal State
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyDoc, setHistoryDoc] = useState(null);

  // Secure Link Guest Access View State (Simulating an external recipient)
  const [guestMode, setGuestMode] = useState(false);
  const [guestToken, setGuestToken] = useState('');
  const [guestPasscode, setGuestPasscode] = useState('');
  const [guestShareData, setGuestShareData] = useState(null);
  const [guestDocData, setGuestDocData] = useState(null);
  const [guestError, setGuestError] = useState('');

  // Helper to get company logo for logged in user account
  const getUserLogo = (user) => {
    if (!user) return null;
    const userName = (user.name || user.userId || '').toUpperCase();
    const userEmail = (user.email || '').toLowerCase();

    if (
      userEmail.includes('nyatigroup') ||
      userEmail.includes('nyati') ||
      userName.includes('NECPL') ||
      userName.includes('NYATI') ||
      userEmail.includes('necpl')
    ) {
      return '/uploads/nyati_logo.png';
    }
    if (userName.includes('MMRCL') || userName.includes('MMRC') || userEmail.includes('mmrcl')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjlVqe7__mbukSAqD0yG5U1pc4OCG8P-uLO3GPA7JZRA&s=10';
    }
    return null;
  };

  const getUserDisplayName = (user) => {
    if (!user) return 'User';
    const email = (user.email || '').toLowerCase();
    const userId = (user.userId || '').toLowerCase();
    const name = (user.name || '').toLowerCase();
    if (email === 'coordination.mmrcl@nyatigroup.com' || userId === 'coordination.mmrcl' || email.includes('coordination.mmrcl') || name.includes('nyati group coordination')) {
      return 'coordination.mmrcl';
    }
    return user.name ? user.name.split(' (')[0] : (user.userId || 'User');
  };

  // Hard Copy Handover Print Receipt View
  const [showPrintReceipt, setShowPrintReceipt] = useState(false);
  const [receiptDoc, setReceiptDoc] = useState(null);

  // RFI Floating Modal States
  const [showRfiModal, setShowRfiModal] = useState(false);
  const [rfiSelectedSection, setRfiSelectedSection] = useState('Project Drawings');
  const [rfiFoldersList, setRfiFoldersList] = useState([]);
  const [rfiFoldersLoading, setRfiFoldersLoading] = useState(false);
  const [rfiSelectedMainFolder, setRfiSelectedMainFolder] = useState('Root');
  const [rfiSelectedSubFolder, setRfiSelectedSubFolder] = useState('');
  const [rfiSelectedFolder, setRfiSelectedFolder] = useState('Root');
  const [rfiFileInput, setRfiFileInput] = useState(null);
  const [rfiFileNameInput, setRfiFileNameInput] = useState('');
  const [rfiSubmitting, setRfiSubmitting] = useState(false);

  // Drag & Drop State for moving files into folders
  const [draggedDoc, setDraggedDoc] = useState(null);
  const [dragOverFolderId, setDragOverFolderId] = useState(null);
  const draggedDocRef = useRef(null);

  const handleFileDragStart = (e, doc) => {
    draggedDocRef.current = doc;
    setDraggedDoc(doc);
    e.dataTransfer.setData('text/plain', doc._id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleFolderDragOver = (e, folderId) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverFolderId !== folderId) {
      setDragOverFolderId(folderId);
    }
  };

  const handleFolderDragLeave = (e, folderId) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverFolderId === folderId) {
      setDragOverFolderId(null);
    }
  };

  const handleFolderDrop = async (e, targetFolder) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverFolderId(null);

    const docToMove = draggedDocRef.current || draggedDoc;
    setDraggedDoc(null);

    if (!docToMove) {
      console.warn('No dragged doc ref found');
      return;
    }

    const targetFolderIdOrName = targetFolder._id || targetFolder.id || targetFolder.name;
    const targetFolderName = targetFolder.name;

    // Check if doc is already in this folder
    if (docToMove.folder === targetFolderIdOrName || docToMove.folder === targetFolderName) {
      return;
    }

    try {
      const currentApiSec = getApiSectionName(activeSection);
      await generalDocsAPI.moveDocument(currentApiSec, docToMove._id, targetFolderIdOrName);
      await fetchGeneralDocs();
    } catch (err) {
      console.error('Failed to move document via drag & drop:', err);
      alert('Failed to move document into folder');
    } finally {
      draggedDocRef.current = null;
    }
  };

  const rfiAvailableSections = [
    { label: 'Site Monitoring & Control', value: 'Site Monitoring & Control' },
    { label: 'Project Drawings', value: 'Project Drawings' },
    { label: 'Quality Management', value: 'Quality Management' },
    { label: 'Environment, Health, and Safety (EHS)', value: 'Environment, Health, and Safety (EHS)' },
    { label: 'MEP & IT', value: 'MEP & IT' },
    { label: 'Project Communication & Letters', value: 'Project Communication & Letters' },
    { label: 'Non-Conformance Report (NCR)', value: 'Non-Conformance Report (NCR)' },
  ];

  const getFolderId = (f) => f._id || f.id;
  const getParentFolderId = (f) => {
    if (!f || !f.parentFolder) return null;
    if (typeof f.parentFolder === 'object') return f.parentFolder._id || f.parentFolder.id;
    return f.parentFolder;
  };

  const rfiMainFolders = rfiFoldersList.filter(f => !getParentFolderId(f) && (!isStructureScoped || matchesFolderStructure(f, activeProjectStructure)));

  const getAllNestedSubfolders = (parentId, depth = 1) => {
    if (!parentId || parentId === 'Root') return [];
    let list = [];
    const directChildren = rfiFoldersList.filter(f => {
      if (isStructureScoped && !matchesFolderStructure(f, activeProjectStructure)) return false;
      const pid = getParentFolderId(f);
      return pid && pid.toString() === parentId.toString();
    });

    for (const child of directChildren) {
      const cId = getFolderId(child);
      list.push({ ...child, depth });
      const deeper = getAllNestedSubfolders(cId, depth + 1);
      list = list.concat(deeper);
    }
    return list;
  };

  const handleMainFolderChange = (folderVal) => {
    setRfiSelectedMainFolder(folderVal);
    setRfiSelectedSubFolder('');
    setRfiSelectedFolder(folderVal);
  };

  const handleSubFolderChange = (subFolderVal) => {
    setRfiSelectedSubFolder(subFolderVal);
    if (subFolderVal) {
      setRfiSelectedFolder(subFolderVal);
    } else {
      setRfiSelectedFolder(rfiSelectedMainFolder);
    }
  };

  const fetchFoldersForRfiSection = async (secName) => {
    const apiSec = getApiSectionName(secName);
    if (!apiSec) return;
    setRfiFoldersLoading(true);
    try {
      const res = await generalDocsAPI.getFolders(apiSec);
      if (res.success && res.data) {
        setRfiFoldersList(res.data);
      } else {
        setRfiFoldersList([]);
      }
    } catch (err) {
      console.error('Failed to fetch folders for RFI section:', err);
      setRfiFoldersList([]);
    } finally {
      setRfiFoldersLoading(false);
    }
  };

  useEffect(() => {
    if (showRfiModal && rfiSelectedSection) {
      fetchFoldersForRfiSection(rfiSelectedSection);
    }
  }, [showRfiModal, rfiSelectedSection]);

  const handleOpenRfiModal = () => {
    setRfiSelectedSection('Project Drawings');
    setRfiSelectedMainFolder('Root');
    setRfiSelectedSubFolder('');
    setRfiSelectedFolder('Root');
    setRfiFileInput(null);
    setRfiFileNameInput('');
    setShowRfiModal(true);
  };

  const handleRfiFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setRfiFileInput(file);
      if (!rfiFileNameInput) {
        const nameWithoutExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        setRfiFileNameInput(nameWithoutExt);
      }
    }
  };

  const handleRfiSubmit = async (e) => {
    e.preventDefault();
    if (!rfiFileInput) {
      alert('Please select an attachment file');
      return;
    }
    if (!rfiFileNameInput.trim()) {
      alert('Please enter a file name');
      return;
    }

    setRfiSubmitting(true);
    try {
      const targetApiSec = getApiSectionName(rfiSelectedSection);
      const fileNameToUse = rfiFileNameInput.trim();
      const structCategory = activeProjectStructure || 'Overall Project';

      // 1. Upload to RFI section (Centralized Master RFI Register)
      const rfiFormData = new FormData();
      rfiFormData.append('file', rfiFileInput);
      rfiFormData.append('name', fileNameToUse);
      rfiFormData.append('folder', 'Root');
      rfiFormData.append('category', structCategory);
      if (currentUser) {
        rfiFormData.append('uploadedByName', currentUser.name || currentUser.userId || currentUser.email || 'coordination.mmrcl');
      }
      await generalDocsAPI.upload('rfi', rfiFormData);

      // 2. Upload to Target section and folder
      const targetFormData = new FormData();
      targetFormData.append('file', rfiFileInput);
      targetFormData.append('name', fileNameToUse);
      targetFormData.append('folder', rfiSelectedFolder || 'Root');
      targetFormData.append('category', structCategory);
      if (currentUser) {
        targetFormData.append('uploadedByName', currentUser.name || currentUser.userId || currentUser.email || 'coordination.mmrcl');
      }
      await generalDocsAPI.upload(targetApiSec, targetFormData);

      setShowRfiModal(false);
      setRfiFileInput(null);
      setRfiFileNameInput('');

      await fetchGeneralDocs();
      await fetchAllUploads();
    } catch (err) {
      console.error('RFI submission error:', err);
      alert(err.response?.data?.message || 'Failed to submit RFI document');
    } finally {
      setRfiSubmitting(false);
    }
  };

  // Fetch all dashboard data
  const loadDashboardData = async () => {
    try {
      const [matrixRes, docsRes, statsRes] = await Promise.all([
        submittalsAPI.getMatrix(),
        documentsAPI.list(),
        submittalsAPI.getStats()
      ]);
      if (matrixRes.success) setMatrixItems(matrixRes.data);
      if (docsRes.success) setDocuments(docsRes.data);
      if (statsRes.success) setStats(statsRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const res = await authAPI.getUsers();
      if (res.success && Array.isArray(res.data)) {
        setAllUsersList(res.data);
      }
    } catch (e) {}
  };

  // Check auth on load
  useEffect(() => {
    generateCaptcha();
    const checkAuth = async () => {
      const token = localStorage.getItem('pmis_token');
      if (token) {
        try {
          const res = await authAPI.getMe();
          if (res.success && res.user) {
            setCurrentUser(res.user);
            localStorage.setItem('pmis_user', JSON.stringify(res.user));
            loadDashboardData();
            fetchAllUsers();
          } else {
            authAPI.logout();
            setCurrentUser(null);
          }
        } catch (err) {
          authAPI.logout();
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
      setAuthLoading(false);
    };
    checkAuth();
  }, []);

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!captchaInput.trim()) {
      setErrorMsg('Please enter the CAPTCHA code.');
      return;
    }

    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      setErrorMsg('Invalid CAPTCHA code! Please try again.');
      generateCaptcha();
      return;
    }

    try {
      const res = await authAPI.login(loginEmail, loginPassword);
      if (res.success) {
        setCurrentUser(res.user);
        loadDashboardData();
        fetchAllUsers();
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Login failed. Try again.');
      generateCaptcha();
    }
  };

  // Switch Quick Login Roles for testing/demo
  const handleQuickRoleSwitch = async (roleEmail) => {
    setErrorMsg('');
    try {
      const res = await authAPI.login(roleEmail, 'password123');
      if (res.success) {
        setCurrentUser(res.user);
        loadDashboardData();
        // Clear guest modes
        setGuestMode(false);
        setGuestShareData(null);
        setGuestDocData(null);
      }
    } catch (err) {
      setErrorMsg('Role switch failed.');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    authAPI.logout();
    setCurrentUser(null);
    setLoginEmail('');
    setLoginPassword('');
    setMatrixItems([]);
    setDocuments([]);
    generateCaptcha();
  };

  // Handle Document Upload (Initial package)
  const handleDocUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      alert('Please select a file to upload');
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('title', uploadTitle);
      formData.append('documentNumber', uploadDocNumber);
      formData.append('submittalMatrixId', selectedMatrixItem._id);
      formData.append('comments', uploadComments);
      formData.append('file', uploadFile);
      if (currentUser) {
        formData.append('uploadedByName', currentUser.name || currentUser.userId || currentUser.email || 'coordination.mmrcl');
      }

      const res = await documentsAPI.upload(formData);
      if (res.success) {
        setShowUploadModal(false);
        // Reset inputs
        setUploadTitle('');
        setUploadDocNumber('');
        setUploadComments('');
        setUploadFile(null);
        // Refresh
        await loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // Handle Revision Upload (Existing package)
  const handleRevisionUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      alert('Please select a file to upload');
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('revision', uploadRevision);
      formData.append('comments', uploadComments);
      formData.append('file', uploadFile);

      const res = await documentsAPI.uploadRevision(selectedDocForRevision._id, formData);
      if (res.success) {
        setSelectedDocForRevision(null);
        setUploadRevision('0');
        setUploadComments('');
        setUploadFile(null);
        await loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Revision upload failed');
    } finally {
      setUploading(false);
    }
  };

  // Handle Document Review (Status issue/Approval)
  const handleDocReview = async (e) => {
    e.preventDefault();
    try {
      const res = await documentsAPI.review(selectedDocForReview._id, reviewStatus, reviewComments);
      if (res.success) {
        setShowReviewModal(false);
        setReviewComments('');
        await loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Review failed');
    }
  };

  // Handle Document Transmission
  const handleDocTransmit = async (e) => {
    e.preventDefault();
    try {
      const res = await documentsAPI.transmit(selectedDocForTransmit._id, transmitToRole, transmitComments);
      if (res.success) {
        setShowTransmitModal(false);
        setTransmitComments('');
        await loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Transmission failed');
    }
  };

  // Handle Hard Copy Verification
  const handleVerifyHardCopies = async (e) => {
    e.preventDefault();
    try {
      const res = await documentsAPI.verifyHardCopies(selectedDocForVerify._id, {
        A1: verifyA1,
        A3: verifyA3,
        A4: verifyA4
      });
      if (res.success) {
        setShowVerifyModal(false);
        await loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Paper copy logging failed');
    }
  };

  // Handle Secure Link Generation
  const handleGenerateShareLink = async (e) => {
    e.preventDefault();
    try {
      const res = await shareAPI.generateLink(
        selectedDocForShare._id,
        selectedVersionForShare._id,
        shareExpiresHours,
        sharePasscode
      );
      if (res.success) {
        const fullLink = `${window.location.origin}?shareToken=${res.data.token}`;
        setGeneratedShareLink(fullLink);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Link generation failed');
    }
  };

  // Handle Secure Link Guest Validation
  const handleVerifyGuestLink = async (tokenVal) => {
    setGuestError('');
    try {
      const res = await shareAPI.verifyToken(tokenVal);
      if (res.success) {
        setGuestShareData(res.data);
      }
    } catch (err) {
      setGuestError(err.response?.data?.message || 'Invalid or expired secure link');
    }
  };

  // Handle Secure Link Access Payload retrieve
  const handleAccessGuestLink = async (e) => {
    e.preventDefault();
    setGuestError('');
    try {
      const res = await shareAPI.accessLink(guestToken, guestPasscode);
      if (res.success) {
        setGuestDocData(res.data);
      }
    } catch (err) {
      setGuestError(err.response?.data?.message || 'Passcode incorrect');
    }
  };

  // Check URL query parameters for active sharing link on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('shareToken');
    if (token) {
      setGuestToken(token);
      setGuestMode(true);
      handleVerifyGuestLink(token);
    }
  }, []);

  // Handle auto-opening document from email notification button link (?openDocId=...&docType=...&section=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let openDocId = params.get('openDocId');
    let docType = params.get('docType');

    if (openDocId) {
      sessionStorage.setItem('pendingOpenDocId', openDocId);
      if (docType) sessionStorage.setItem('pendingDocType', docType);
      if (params.get('section')) sessionStorage.setItem('pendingSection', params.get('section'));
    } else {
      openDocId = sessionStorage.getItem('pendingOpenDocId');
      docType = sessionStorage.getItem('pendingDocType') || 'general';
    }

    if (openDocId && currentUser) {
      const savedSection = sessionStorage.getItem('pendingSection');
      sessionStorage.removeItem('pendingOpenDocId');
      sessionStorage.removeItem('pendingDocType');
      sessionStorage.removeItem('pendingSection');
      const autoOpenDoc = async () => {
        try {
          if (docType === 'submittal') {
            const res = await documentsAPI.getDetails(openDocId);
            if (res && res.success && res.data) {
              handleViewRegisterDoc(res.data);
            }
          } else {
            const res = await generalDocsAPI.getDocById(openDocId);
            if (res && res.success && res.data) {
              const doc = res.data;
              const targetSec = (doc.section || params.get('section') || '').toLowerCase();
              if (targetSec) {
                const matchingSec = generalDocSections.find(s => {
                  const apiName = getApiSectionName(s).toLowerCase();
                  const sLower = s.toLowerCase();
                  return apiName === targetSec || sLower === targetSec ||
                    (targetSec.includes('monitor') && sLower.includes('monitor')) ||
                    (targetSec.includes('drawing') && sLower.includes('drawing')) ||
                    (targetSec.includes('quality') && sLower.includes('quality')) ||
                    (targetSec.includes('ehs') && sLower.includes('ehs'));
                });
                if (matchingSec) {
                  setActiveSection(matchingSec);
                }
              }
              handleViewGeneralDoc(doc);
            }
          }
        } catch (err) {
          console.error('Error auto-opening document from email link:', err);
        }
      };

      autoOpenDoc();

      // Clear query params from browser URL after opening document
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }
  }, [currentUser]);

  // Show detailed revision history logs
  const openHistoryModal = async (doc) => {
    try {
      const res = await documentsAPI.getDetails(doc._id);
      if (res.success) {
        setHistoryDoc(res.data);
        setShowHistoryModal(true);
      }
    } catch (err) {
      alert('Failed to load document history');
    }
  };

  // Printable receipt view
  const openPrintReceipt = async (doc) => {
    try {
      const res = await documentsAPI.getDetails(doc._id);
      if (res.success) {
        setReceiptDoc(res.data);
        setShowPrintReceipt(true);
      }
    } catch (err) {
      alert('Failed to load transmission metadata for receipt');
    }
  };

  const generalDocSections = [
    'Tender Documents',
    'Contractual Documents',
    'RA Bill Tax Invoice',
    'Site Monitoring & Control',
    'Project Monitoring & Control',
    'Project Drawings',
    'Quality Management',
    'Environment, Health, and Safety (EHS)',
    'MEP & IT',
    'Project Communication & Letters',
    'Project Documents & Registration',
    'Non-Conformance Report (NCR)',
    'RFI',
    'RFI Register'
  ];

  const getApiSectionName = (secName) => {
    if (!secName) return '';
    const lower = secName.toLowerCase();
    if (lower === 'dashboard' || lower === 'project details') return '';
    if (lower === 'tender documents' || lower === 'tender') return 'tender';
    if (lower === 'contractual documents' || lower === 'contractual') return 'contractual';
    if (lower.includes('bill') || lower.includes('invoice') || lower === 'ra bill tax invoice') return 'ra_bill';
    if (lower.includes('monitor')) return 'monitor';
    if (lower.includes('drawing')) return 'drawing';
    if (lower.includes('quality')) return 'quality';
    if (lower.includes('ehs') || lower.includes('safety')) return 'ehs';
    if (lower.includes('mep')) return 'mep';
    if (lower.includes('communication') || lower.includes('letter') || lower.includes('registration') || lower.includes('registrations')) return 'registrations';
    if (lower.includes('approved') || lower.includes('approve') || lower.includes('noc')) return 'approved_nocs';
    if (lower.includes('ncr') || lower.includes('non-conformance') || lower.includes('conformance')) return 'ncr';
    if (lower === 'rfi' || lower === 'rfi register') return 'rfi';
    return lower;
  };

  // Fetch general documents and folders when active section or active project structure changes
  useEffect(() => {
    const apiSec = getApiSectionName(activeSection);
    if (apiSec && (generalDocSections.includes(activeSection) || generalDocSections.includes(apiSec)) && currentUser) {
      setFolderPath([]); // Reset folder path when switching sections or structure
      setGeneralDocSearch(''); // Reset search filter when switching sections or structure
      setGeneralDocDateSearch('');
      setActiveTab('documents'); // Default to Documents Register view
      setRfiStructureFilter('All'); // Default RFI structure filter to All
      fetchGeneralDocs();
    }
  }, [activeSection, activeProjectStructure, currentUser]);

  const fetchGeneralDocs = async () => {
    if (!currentUser) return;
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    if (allUsersList.length === 0) {
      fetchAllUsers();
    }

    setTenderLoading(true);
    try {
      const [docsRes, foldersRes] = await Promise.all([
        generalDocsAPI.list(apiSec),
        generalDocsAPI.getFolders(apiSec)
      ]);

      if (docsRes.success && foldersRes.success) {
        let docs = docsRes.data || [];
        const folders = foldersRes.data || [];

        // Auto-fix misplaced document (e.g. 123456) for Minutes of Meeting if it was saved into Root
        const momFolder = folders.find(f => {
          const fName = (f.name || '').toLowerCase();
          return fName.includes('minutes of meeting');
        });

        if (momFolder && momFolder._id) {
          const misplacedDoc = docs.find(d =>
            (d.name === '123456' || d.originalName === '1691_001.pdf') &&
            (d.folder === 'Root' || !d.folder || d.folder === 'root')
          );
          if (misplacedDoc) {
            try {
              await generalDocsAPI.moveDocument(apiSec, misplacedDoc._id, momFolder._id.toString());
              misplacedDoc.folder = momFolder._id.toString();
              setExpandedFoldersMap(prev => ({
                ...prev,
                [momFolder._id]: true
              }));
            } catch (moveErr) {
              console.error('Auto-move document to Minutes of Meeting notice:', moveErr);
            }
          }
        }

        if (apiSec === 'ncr') {
          docs = docs.map(d => {
            let localData = null;
            try {
              const saved = localStorage.getItem(`pmis_ncr_${d._id}`);
              if (saved) localData = JSON.parse(saved);
            } catch (e) {}

            const isApproved = Boolean(
              d.approvalStatus === 'Approved' ||
              localData?.ncStatus === 'NC Removed' ||
              d.ncStatus === 'NC Removed' ||
              localData?.ncApprovedCompliance ||
              d.ncApprovedCompliance
            );
            const isRequested = Boolean(
              isApproved ||
              d.ncRequested ||
              localData?.ncRequested
            );

            return {
              ...d,
              ncStatus: isApproved ? 'NC Removed' : 'NC Pending',
              ncRequested: isRequested,
              ncRequestedBy: d.ncRequestedBy || localData?.ncRequestedBy || (isRequested ? 'NECPL' : ''),
              ncRequestedAt: d.ncRequestedAt || localData?.ncRequestedAt || null,
              ncApprovedCompliance: isApproved,
              ncApprovedBy: d.ncApprovedBy || localData?.ncApprovedBy || (isApproved ? 'PMC' : ''),
              ncApprovedAt: d.ncApprovedAt || localData?.ncApprovedAt || null,
              subDocuments: (d.subDocuments || []).map(s => {
                let subLocal = null;
                try {
                  const savedSub = localStorage.getItem(`pmis_ncr_sub_${s._id}`);
                  if (savedSub) subLocal = JSON.parse(savedSub);
                } catch (e) {}
                const subApproved = Boolean(
                  s.approvalStatus === 'Approved' ||
                  subLocal?.ncStatus === 'NC Removed' ||
                  s.ncStatus === 'NC Removed' ||
                  subLocal?.ncApprovedCompliance ||
                  s.ncApprovedCompliance
                );
                const subRequested = Boolean(
                  subApproved ||
                  s.ncRequested ||
                  subLocal?.ncRequested
                );
                return {
                  ...s,
                  ncStatus: subApproved ? 'NC Removed' : 'NC Pending',
                  ncRequested: subRequested,
                  ncRequestedBy: s.ncRequestedBy || subLocal?.ncRequestedBy || (subRequested ? 'NECPL' : ''),
                  ncRequestedAt: s.ncRequestedAt || subLocal?.ncRequestedAt || null,
                  ncApprovedCompliance: subApproved,
                  ncApprovedBy: s.ncApprovedBy || subLocal?.ncApprovedBy || (subApproved ? 'PMC' : ''),
                  ncApprovedAt: s.ncApprovedAt || subLocal?.ncApprovedAt || null,
                };
              })
            };
          });
        }

        setTenderDocs(docs);
        setTenderFolders(folders);
        fetchAllUploads();
      } else {
        if (docsRes.success) setTenderDocs(docsRes.data);
        if (foldersRes.success) setTenderFolders(foldersRes.data);
        fetchAllUploads();
      }
    } catch (err) {
      console.error(`Failed to load ${activeSection} documents & folders:`, err);
    } finally {
      setTenderLoading(false);
    }
  };

  const handleCreateTenderFolder = async (e) => {
    e.preventDefault();
    if (!tenderFolderNameInput || !tenderFolderNameInput.trim()) {
      alert('Please enter a folder name');
      return;
    }
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    let parentId = null;
    if (targetCategoryForCreateFolder && targetCategoryForCreateFolder !== 'ROOT') {
      parentId = targetCategoryForCreateFolder;
    } else if (targetCategoryForCreateFolder === 'ROOT') {
      parentId = null;
    } else if (targetParentFolderForCreate) {
      parentId = (targetParentFolderForCreate._id || targetParentFolderForCreate.id)?.toString();
    } else if (selectedTenderFolderId && selectedTenderFolderId !== 'Root') {
      parentId = selectedTenderFolderId;
    }

    setTenderFolderCreating(true);
    try {
      const isStructureScoped = Boolean(activeProjectStructure && !['Tender Documents', 'Contractual Documents', 'RA Bill Tax Invoice'].includes(activeSection));
      const folderCategory = isStructureScoped ? activeProjectStructure : null;
      const res = await generalDocsAPI.createFolder(apiSec, tenderFolderNameInput.trim(), parentId, folderCategory);
      if (res.success) {
        setShowTenderFolderModal(false);
        setTenderFolderNameInput('');
        setTargetParentFolderForCreate(null);
        setTargetCategoryForCreateFolder('ROOT');

        // Fetch fresh list of documents and folders
        const docsRes = await generalDocsAPI.list(apiSec);
        const foldersRes = await generalDocsAPI.getFolders(apiSec);

        if (docsRes.success) setTenderDocs(docsRes.data);
        if (foldersRes.success) {
          const freshFolders = foldersRes.data;
          setTenderFolders(freshFolders);

          // If created inside a parent folder, expand target folder and all its parent/ancestor folders
          if (parentId) {
            const targetIdStr = parentId.toString();
            const newExpanded = { [targetIdStr]: true };
            let curr = freshFolders.find(f => (f._id || f.id)?.toString() === targetIdStr);
            while (curr) {
              const pid = curr.parentFolder ? (typeof curr.parentFolder === 'object' ? (curr.parentFolder._id || curr.parentFolder.id) : curr.parentFolder) : null;
              if (!pid) break;
              const pidStr = pid.toString();
              newExpanded[pidStr] = true;
              curr = freshFolders.find(f => (f._id || f.id)?.toString() === pidStr);
            }
            setExpandedFoldersMap(prev => ({
              ...prev,
              ...newExpanded
            }));
          }
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Folder creation failed');
    } finally {
      setTenderFolderCreating(false);
    }
  };

  const handleDeleteFolder = async (id) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    try {
      const res = await generalDocsAPI.deleteFolder(apiSec, id);
      if (res.success) {
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Folder deletion failed');
    }
  };

  const handleRenameFolder = async (e) => {
    e.preventDefault();
    if (!renameFolderNameInput || !renameFolderNameInput.trim()) {
      alert('Please enter a new folder name');
      return;
    }
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    setRenameFolderSaving(true);
    try {
      const res = await generalDocsAPI.renameFolder(apiSec, renameFolderId, renameFolderNameInput.trim());
      if (res.success) {
        setShowRenameFolderModal(false);
        setRenameFolderNameInput('');
        setRenameFolderId(null);
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Folder rename failed');
    } finally {
      setRenameFolderSaving(false);
    }
  };

  const handleTenderUpload = async (e) => {
    e.preventDefault();
    if (!tenderUploadFile) {
      alert('Please select a file to upload');
      return;
    }
    if (!tenderUploadName) {
      alert('Please enter a document name');
      return;
    }
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    setTenderUploading(true);
    try {
      let targetFolder = selectedTenderFolderId;
      let matchedFolderId = null;

      if (tenderUploadCategory) {
        const cleanCat = tenderUploadCategory.trim().toLowerCase();
        const unnumberedCat = cleanCat.replace(/^\d+\.\s*/, '');

        const matchedFolder = tenderFolders.find(f => {
          if (!f.name) return false;
          const fName = f.name.trim().toLowerCase();
          const fUnnumbered = fName.replace(/^\d+\.\s*/, '');
          const structureMatch = !isStructureScoped || matchesFolderStructure(f, activeProjectStructure);
          return (fName === cleanCat || fUnnumbered === unnumberedCat || fName.includes(unnumberedCat) || unnumberedCat.includes(fUnnumbered)) && structureMatch;
        }) || tenderFolders.find(f => {
          if (!f.name) return false;
          const fName = f.name.trim().toLowerCase();
          const fUnnumbered = fName.replace(/^\d+\.\s*/, '');
          return fName === cleanCat || fUnnumbered === unnumberedCat || fName.includes(unnumberedCat) || unnumberedCat.includes(fUnnumbered);
        });

        if (matchedFolder) {
          matchedFolderId = (matchedFolder._id || matchedFolder.id || matchedFolder.name).toString();
          targetFolder = matchedFolderId;
        } else {
          targetFolder = tenderUploadCategory;
        }
      }

      if (!targetFolder) {
        targetFolder = 'Root';
      }

      const formData = new FormData();
      formData.append('name', tenderUploadName);
      formData.append('folder', targetFolder);
      formData.append('category', activeProjectStructure || tenderUploadCategory || 'Overall Project');
      formData.append('file', tenderUploadFile);
      if (currentUser) {
        formData.append('uploadedByName', currentUser.name || currentUser.userId || currentUser.email || 'coordination.mmrcl');
      }

      const res = await generalDocsAPI.upload(apiSec, formData);
      if (res.success) {
        setShowTenderUploadModal(false);
        setTenderUploadName('');
        setTenderUploadFile(null);
        setTenderUploadCategory('');

        // Expand the target folder so the newly uploaded file is immediately visible inside it
        const folderToExpand = matchedFolderId || (targetFolder !== 'Root' ? targetFolder : null);
        if (folderToExpand) {
          setExpandedFoldersMap(prev => ({
            ...prev,
            [folderToExpand]: true
          }));
        }

        await fetchGeneralDocs();
      }
    } catch (err) {
      console.error('Upload document error:', err);
      const errMsg = err.response?.data?.message || (typeof err.response?.data === 'string' && !err.response?.data.includes('<!DOCTYPE') ? err.response?.data : null) || err.message || 'Upload failed';
      alert(errMsg);
    } finally {
      setTenderUploading(false);
    }
  };

  const handleDownloadSecureFile = async (downloadUrl, filename) => {
    try {
      const response = await api.get(downloadUrl, {
        responseType: 'blob'
      });

      // Check if backend returned JSON error inside blob
      if (response.data && response.data.type && response.data.type.includes('application/json')) {
        const text = await response.data.text();
        try {
          const json = JSON.parse(text);
          alert(json.message || 'Failed to download file.');
          return;
        } catch (e) {}
      }

      let downloadFilename = filename;
      const contentDisposition = response.headers ? response.headers['content-disposition'] : null;
      if (contentDisposition) {
        const match = contentDisposition.match(/filename\*?=['"]?(?:UTF-\d['"]*)?([^;\r\n"']*)['"]?/i);
        if (match && match[1]) {
          try {
            downloadFilename = decodeURIComponent(match[1].trim());
          } catch (e) {
            downloadFilename = match[1].trim();
          }
        }
      }
      if (!downloadFilename) downloadFilename = 'downloaded_file';

      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', downloadFilename);
      document.body.appendChild(link);
      link.click();

      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
      let errMsg = 'Failed to download file. Please check authorization or try again.';
      if (err.response && err.response.data instanceof Blob) {
        try {
          const text = await err.response.data.text();
          const json = JSON.parse(text);
          if (json.message) errMsg = json.message;
        } catch (e) {}
      }
      alert(errMsg);
    }
  };

  const handleDownloadGeneralDoc = (doc) => {
    handleMarkDocumentViewed(doc);
    const apiSec = getApiSectionName(doc.section || activeSection);
    if (!apiSec) return;
    const url = generalDocsAPI.getDownloadUrl(apiSec, doc._id);
    handleDownloadSecureFile(url, doc.originalName || doc.name);
  };

  const handleViewDocument = async ({ title, filename, viewUrl, downloadUrl, mimeType }) => {
    setPreviewLoading(true);
    setShowPreviewModal(true);
    setPreviewTextContent('');
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
    setPreviewBlob(null);
    setPreviewDoc({
      title,
      filename,
      viewUrl,
      downloadUrl,
      mimeType
    });

    try {
      const response = await api.get(viewUrl || downloadUrl, { responseType: 'blob' });
      const detectedType = mimeType || response.headers['content-type'] || '';
      const blob = new Blob([response.data], { type: detectedType });
      const blobUrl = URL.createObjectURL(blob);
      setPreviewBlob(blob);
      setPreviewBlobUrl(blobUrl);

      if (
        detectedType.includes('text') ||
        detectedType.includes('json') ||
        filename.toLowerCase().endsWith('.txt') ||
        filename.toLowerCase().endsWith('.csv') ||
        filename.toLowerCase().endsWith('.json') ||
        filename.toLowerCase().endsWith('.md')
      ) {
        const text = await blob.text();
        setPreviewTextContent(text);
      }
    } catch (err) {
      console.error('Failed to load file preview:', err);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleViewGeneralDoc = (doc) => {
    handleMarkDocumentViewed(doc);
    const apiSec = getApiSectionName(doc.section || activeSection);
    if (!apiSec) return;
    const viewUrl = generalDocsAPI.getViewUrl(apiSec, doc._id);
    const downloadUrl = generalDocsAPI.getDownloadUrl(apiSec, doc._id);
    handleViewDocument({
      title: doc.name,
      filename: doc.originalName || doc.name,
      viewUrl,
      downloadUrl,
      mimeType: doc.mimeType
    });
  };

  const handleViewGeneralSubDoc = (parentDoc, subDoc) => {
    const apiSec = getApiSectionName(parentDoc.section || activeSection);
    if (!apiSec || !subDoc._id || !parentDoc._id) return;
    const viewUrl = generalDocsAPI.getSubDocViewUrl(apiSec, parentDoc._id, subDoc._id);
    const downloadUrl = generalDocsAPI.getSubDocDownloadUrl(apiSec, parentDoc._id, subDoc._id);
    handleViewDocument({
      title: subDoc.name || subDoc.originalName,
      filename: subDoc.originalName || subDoc.name,
      viewUrl,
      downloadUrl,
      mimeType: subDoc.mimeType
    });
  };

  const handleViewRegisterDoc = (doc, version) => {
    const versionObj = version || doc.versions?.[doc.versions.length - 1];
    if (!versionObj) return;
    const viewUrl = documentsAPI.getViewUrl(versionObj._id);
    const downloadUrl = documentsAPI.getDownloadUrl(versionObj._id);
    handleViewDocument({
      title: `${doc.title} (Rev ${versionObj.revision})`,
      filename: versionObj.originalName || doc.title,
      viewUrl,
      downloadUrl,
      mimeType: versionObj.mimeType
    });
  };

  const handleDeleteDocument = async (id) => {
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    try {
      const res = await generalDocsAPI.deleteDocument(apiSec, id);
      if (res.success) {
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'File deletion failed');
    }
  };

  const handleRenameDocument = async (e) => {
    e.preventDefault();
    if (!renameFileNameInput) {
      alert('Please enter a new name');
      return;
    }
    const apiSec = getApiSectionName(activeSection);
    if (!apiSec) return;

    setRenameFileSaving(true);
    try {
      const res = await generalDocsAPI.renameDocument(apiSec, renameFileId, renameFileNameInput);
      if (res.success) {
        setShowRenameModal(false);
        setRenameFileNameInput('');
        setRenameFileId(null);
        await fetchGeneralDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'File rename failed');
    } finally {
      setRenameFileSaving(false);
    }
  };

  // Filter matrix elements based on search
  const filteredMatrix = matrixItems.filter(item =>
    item.name.toLowerCase().includes(matrixSearch.toLowerCase()) ||
    item.code.toLowerCase().includes(matrixSearch.toLowerCase())
  );

  // Filter document register based on search and status
  const filteredDocs = documents.filter(doc => {
    const q = docSearch.toLowerCase();
    const matchSearch = doc.title.toLowerCase().includes(q) ||
      doc.documentNumber.toLowerCase().includes(q) ||
      doc.submittalMatrixId?.name.toLowerCase().includes(q) ||
      (doc.versions && doc.versions.some(v => v.originalName && v.originalName.toLowerCase().includes(q)));

    if (statusFilter === 'All') return matchSearch;
    if (statusFilter === 'Pending') return matchSearch && doc.status === 'Pending Engineer Review';
    if (statusFilter === 'Comments Issued') return matchSearch && doc.status === 'Engineer Reviewed - Comments Issued';
    if (statusFilter === 'Transmitted') return matchSearch && doc.status === 'Transmitted to Employer';
    if (statusFilter === 'Approved') return matchSearch && ['Employer Approved', 'Approved with Comments'].includes(doc.status);
    return matchSearch;
  });

  const getSubmittalCategory = (code) => {
    const num = parseInt(code?.replace('MMRCL-SUB-', '') || '0');
    if (num >= 1 && num <= 5) return 'Site Monitoring & Control';
    if (num === 8 || num === 9) return 'Site Monitoring & Control';
    if (num === 6 || num === 7 || num === 10) return 'Project Drawings';
    if (num === 11 || num === 19 || num === 20 || num === 21) return 'Project Communication & Letters';
    if (num === 12 || num === 13) return 'MEP & IT';
    if (num >= 14 && num <= 16) return 'Quality Management';
    if (num === 17 || num === 18) return 'Environment, Health, and Safety (EHS)';
    if (num === 22) return 'Project Details';
    return 'Tender Documents';
  };

  const sectionMatrix = filteredMatrix.filter(item => {
    const cat = getSubmittalCategory(item.code);
    return cat === activeSection || (activeSection === 'Site Monitoring & Control' && cat === 'Project Monitoring & Control') || (activeSection === 'Project Communication & Letters' && cat === 'Project Documents & Registration');
  });
  const sectionDocs = filteredDocs.filter(doc => {
    const cat = getSubmittalCategory(doc.submittalMatrixId?.code);
    return cat === activeSection || (activeSection === 'Site Monitoring & Control' && cat === 'Project Monitoring & Control') || (activeSection === 'Project Communication & Letters' && cat === 'Project Documents & Registration');
  });

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-sky-400">
        <RefreshCw className="h-10 w-10 animate-spin" />
        <span className="ml-3 font-semibold text-lg">Loading PMIS Services...</span>
      </div>
    );
  }

  // Print view override render
  if (showPrintReceipt && receiptDoc) {
    const latestVersion = receiptDoc.versions[receiptDoc.versions.length - 1];
    const expected = receiptDoc.submittalMatrixId.paperCopies;
    const received = latestVersion.hardCopiesReceived;

    return (
      <div className="p-8 max-w-3xl mx-auto bg-white text-black min-h-screen">
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight uppercase">MMRCL PMIS</h1>
            <p className="text-sm font-semibold text-slate-700">Project Management Information System</p>
            <p className="text-xs text-slate-500">In accordance with MMRCL/MB&SQ/VOL-3 PMIS Rule 14</p>
          </div>
          <div className="text-right">
            <h2 className="text-lg font-bold text-slate-800">TRANSMISSION RECEIPT</h2>
            <p className="text-xs font-semibold text-slate-500">Date: {new Date(latestVersion.uploadedAt).toLocaleDateString()}</p>
            <p className="text-xs font-semibold text-slate-500">Doc ID: {receiptDoc.documentNumber}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 border-b pb-6 text-sm">
          <div>
            <h3 className="font-bold text-slate-800 uppercase mb-2">Origin (Contractor)</h3>
            <p><span className="font-semibold text-slate-600">Company:</span> L&T Construction MMRCL JV</p>
            <p><span className="font-semibold text-slate-600">Submitted By:</span> {receiptDoc.creator?.name}</p>
            <p><span className="font-semibold text-slate-600">Role:</span> Contractor</p>
          </div>
          <div>
            <h3 className="font-bold text-slate-800 uppercase mb-2">Destination (Engineer Site Office)</h3>
            <p><span className="font-semibold text-slate-600">Site Authority:</span> MMRCL General Consultant</p>
            <p><span className="font-semibold text-slate-600">Verified By:</span> {latestVersion.hardCopiesVerifiedBy?.name || 'Pending Site Verification'}</p>
            <p><span className="font-semibold text-slate-600">Verification Status:</span> {latestVersion.hardCopiesVerifiedBy ? 'Verified & Registered' : 'Electronic Only'}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-slate-800 uppercase mb-2 text-sm">Submittal Details</h3>
          <table className="w-full text-sm border-collapse border border-slate-300">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="border p-2">Submittal Type</th>
                <th className="border p-2">Document Title</th>
                <th className="border p-2">Revision</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2 font-medium">{receiptDoc.submittalMatrixId.name}</td>
                <td className="border p-2">{receiptDoc.title}</td>
                <td className="border p-2">Rev {receiptDoc.currentRevision}</td>
                <td className="border p-2 font-semibold text-sky-800">{receiptDoc.status}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-slate-800 uppercase mb-2 text-sm">PMIS Hard-Copy Handover Audit</h3>
          <p className="text-xs text-slate-500 mb-3">Verification of physical print counts as per the employer requirements submittal matrix:</p>

          <table className="w-full text-sm border-collapse border border-slate-300">
            <thead>
              <tr className="bg-slate-100 text-center">
                <th className="border p-2 text-left">Paper Format</th>
                <th className="border p-2">Expected Matrix Count</th>
                <th className="border p-2">Actual Received Count</th>
                <th className="border p-2">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="text-center">
              <tr>
                <td className="border p-2 text-left font-semibold">A1 Drawings</td>
                <td className="border p-2">{expected.A1}</td>
                <td className="border p-2">{received.A1}</td>
                <td className="border p-2 font-semibold">
                  {received.A1 >= expected.A1 ? (
                    <span className="text-green-600">✓ Met</span>
                  ) : (
                    <span className="text-amber-600">⚠ Short (-{expected.A1 - received.A1})</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="border p-2 text-left font-semibold">A3 Drawings/Programs</td>
                <td className="border p-2">{expected.A3}</td>
                <td className="border p-2">{received.A3}</td>
                <td className="border p-2 font-semibold">
                  {received.A3 >= expected.A3 ? (
                    <span className="text-green-600">✓ Met</span>
                  ) : (
                    <span className="text-amber-600">⚠ Short (-{expected.A3 - received.A3})</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="border p-2 text-left font-semibold">A4 Documents/Reports</td>
                <td className="border p-2">{expected.A4}</td>
                <td className="border p-2">{received.A4}</td>
                <td className="border p-2 font-semibold">
                  {received.A4 >= expected.A4 ? (
                    <span className="text-green-600">✓ Met</span>
                  ) : (
                    <span className="text-amber-600">⚠ Short (-{expected.A4 - received.A4})</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-8">
          <h3 className="font-bold text-slate-800 uppercase mb-1 text-sm font-semibold">Verification Audit Logs</h3>
          <p className="text-xs text-slate-700 italic border-l-4 border-slate-800 pl-3 py-2 bg-slate-50">
            "We hereby certify that the electronic capture at point of origin has been synchronized with this physical print handover ledger."
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 mt-12 pt-8 text-center text-sm border-t">
          <div>
            <div className="h-16"></div>
            <div className="border-t border-dashed border-slate-500 pt-2 font-semibold">Contractor Representative Signature</div>
            <div className="text-xs text-slate-500">{receiptDoc.creator?.name}</div>
          </div>
          <div>
            <div className="h-16"></div>
            <div className="border-t border-dashed border-slate-500 pt-2 font-semibold">GC Resident Engineer / Inspector Signature</div>
            <div className="text-xs text-slate-500">{latestVersion.hardCopiesVerifiedBy?.name || 'Not yet signed'}</div>
          </div>
        </div>

        <div className="mt-16 no-print flex justify-end space-x-3 bg-slate-900 p-4 rounded-xl text-white">
          <button
            onClick={() => setShowPrintReceipt(false)}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-sm font-semibold rounded-lg transition"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-sm font-semibold rounded-lg flex items-center transition"
          >
            <Printer className="mr-2 h-4 w-4" /> Print Handover Receipt
          </button>
        </div>
      </div>
    );
  }

  // Guest Link Secure Viewer Render
  if (guestMode) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full mx-auto space-y-8 glass-panel p-8 rounded-2xl border border-slate-200 bg-white shadow-md">
          <div>
            <div className="flex justify-center">
              <Shield className="h-12 w-12 text-sky-600 animate-pulse-subtle" />
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
              MMRCL PMIS Secure Link
            </h2>
            <p className="mt-2 text-center text-sm text-slate-500">
              Electronic Document Transmission Portal
            </p>
          </div>

          {guestError && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 flex-shrink-0 text-red-600" />
              <span>{guestError}</span>
            </div>
          )}

          {!guestShareData ? (
            <div className="flex flex-col items-center justify-center py-6 text-slate-500">
              <RefreshCw className="h-8 w-8 animate-spin text-sky-600" />
              <p className="mt-2 text-sm">Validating secure sharing token...</p>
            </div>
          ) : (
            <div>
              <div className="bg-slate-50 p-4 rounded-xl space-y-3 mb-6 border border-slate-200 text-sm">
                <div>
                  <span className="text-slate-500 block text-xs">Document Type</span>
                  <span className="font-semibold text-slate-800">{guestShareData.documentTitle}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 block text-xs">Drawing / Doc ID</span>
                    <span className="font-semibold text-slate-800">{guestShareData.documentNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-xs">Active Version</span>
                    <span className="font-semibold text-slate-800">Rev {guestShareData.revision}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                  <div>
                    <span className="text-slate-500 block text-xs">Shared By</span>
                    <span className="font-medium text-slate-800">{guestShareData.createdBy}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-xs">Originating Office</span>
                    <span className="font-medium text-slate-800">{guestShareData.createdFrom}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <span className="text-slate-500 block text-xs">Link Expires At</span>
                  <span className="font-semibold text-amber-600">{new Date(guestShareData.expiresAt).toLocaleString()}</span>
                </div>
              </div>

              {!guestDocData ? (
                <form onSubmit={handleAccessGuestLink} className="space-y-4">
                  {guestShareData.passcodeRequired ? (
                    <div>
                      <label htmlFor="passcode" className="block text-sm font-medium text-slate-600">
                        Enter Security Passcode
                      </label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                          type="password"
                          name="passcode"
                          id="passcode"
                          required
                          value={guestPasscode}
                          onChange={(e) => setGuestPasscode(e.target.value)}
                          className="pl-10 block w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm py-2.5 focus:bg-white transition"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-green-700 mb-4 bg-green-50 p-2 border border-green-150 rounded">
                      No password protection required. You can access the documents directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 border border-transparent rounded-lg text-sm font-semibold text-white bg-sky-655 bg-sky-600 hover:bg-sky-700 transition flex justify-center items-center shadow-sm"
                  >
                    Authenticate Link
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 p-3 rounded-lg text-sm text-green-700">
                    <p className="font-semibold">Authentication Successful</p>
                    <p className="text-xs">Document metadata and stream tokens unlocked.</p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                    <span className="text-slate-500 block text-xs">Unlocked File</span>
                    <p className="font-semibold text-sm text-slate-850 truncate">{guestDocData.version.originalName}</p>
                    <p className="text-xs text-slate-450 text-slate-500">Size: {(guestDocData.version.fileSize / (1024 * 1024)).toFixed(2)} MB</p>
                    <p className="text-xs text-slate-450 text-slate-500">Review Status: <span className="font-semibold text-sky-600">{guestDocData.version.reviewStatus}</span></p>
                  </div>

                  <a
                    href={shareAPI.getSharedDownloadUrl(guestToken, guestPasscode)}
                    download
                    className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition flex justify-center items-center shadow-sm"
                  >
                    <Download className="mr-2 h-5 w-5" /> Download Document File
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="text-center">
            <button
              onClick={() => {
                setGuestMode(false);
                window.history.pushState({}, document.title, window.location.pathname);
              }}
              className="text-xs text-slate-555 text-slate-500 hover:text-slate-700 transition underline"
            >
              Go to Portal Login
            </button>
          </div>
        </div>
        <div className="text-center text-xs text-slate-400">
          MMRCL Vol-3 Employer's Requirements PMIS Rule 14 Handover. Secure End-to-End Encryption.
        </div>
      </div>
    );
  }

  // Portal Login Form Render (if no user logged in)
  if (!currentUser) {
    return (
      <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950 select-none">
        {/* Building Background Image (Full Clarity & Visibility) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100 scale-105"
          style={{ backgroundImage: `url('/uploads/metro_bhawan.jpg')` }}
        />
        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-slate-900/10 to-slate-950/30" />

        {/* Light Glassmorphism Translucent Container (Building Photo Visible Behind Glass) */}
        <div className="relative z-10 max-w-xl md:max-w-2xl w-full space-y-6 p-8 md:p-10 rounded-3xl border border-white/80 bg-white/45 backdrop-blur-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] text-slate-900">
          <div className="flex justify-between items-center space-x-4">
            {/* Left Logo (MMRCL) */}
            <div className="flex-shrink-0 bg-white/80 p-2 rounded-2xl shadow-md border border-white/70 flex items-center justify-center overflow-hidden backdrop-blur-md">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjlVqe7__mbukSAqD0yG5U1pc4OCG8P-uLO3GPA7JZRA&s=10"
                alt="MMRCL Logo"
                className="h-14 w-14 object-contain rounded-xl"
              />
            </div>

            {/* Middle Title & Subtitle */}
            <div className="flex-1 text-center px-2">
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-wide">
                MMRCL NECPL PMIS Portal
              </h2>
              <p className="mt-1 text-xs text-slate-900 leading-relaxed font-bold uppercase tracking-tight">
                Construction Of Metro Bhawan & Staff Quarters For Mumbai Metro Rail Corporation Limited In Mumbai
              </p>
            </div>

            {/* Right Logo (NYATI) */}
            <div className="flex-shrink-0 bg-white/80 p-2 rounded-2xl shadow-md border border-white/70 flex items-center justify-center overflow-hidden backdrop-blur-md">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAGavyGhFQr76WetCwQPPqyKRjiAKfgJFBiNxZlNlzO_J75_6Un9uDyaI&s=10"
                alt="Nyati Group Logo"
                className="h-14 w-14 object-contain rounded-xl"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="bg-rose-50/90 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs flex items-center shadow-sm backdrop-blur-md">
              <AlertTriangle className="h-4 w-4 mr-2 flex-shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form className="mt-6 space-y-5" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  User ID
                </label>
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="appearance-none block w-full px-4 py-2.5 bg-white/60 border border-white/80 placeholder-slate-500 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/90 text-sm transition shadow-sm backdrop-blur-md"
                  placeholder="Enter User ID (e.g. NECPL, MMRCL, PMC)"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleOpenForgotPassword}
                    className="text-xs font-bold text-sky-800 hover:text-sky-950 transition underline underline-offset-2"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="appearance-none block w-full pl-4 pr-10 py-2.5 bg-white/60 border border-white/80 placeholder-slate-500 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/90 text-sm transition shadow-sm backdrop-blur-md"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-700 focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* CAPTCHA SECTION */}
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
                  <span>Captcha Verification</span>
                  <span className="text-[10px] text-slate-600 font-semibold uppercase">Case-insensitive</span>
                </label>
                <div className="flex items-center space-x-3">
                  {/* Styled Captcha Display Box */}
                  <div className="relative flex items-center justify-between px-3 py-2 bg-slate-900/90 border border-white/60 rounded-xl shadow-inner select-none overflow-hidden min-w-[140px] backdrop-blur-md">
                    {/* Background Noise SVG Lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="12" x2="100%" y2="28" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 2" />
                      <line x1="0" y1="32" x2="100%" y2="14" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" />
                      <line x1="15%" y1="0" x2="85%" y2="100%" stroke="#10b981" strokeWidth="1" />
                    </svg>

                    {/* Captcha Text */}
                    <div className="relative z-10 font-mono text-lg font-black tracking-widest text-slate-100 italic select-none pl-1" style={{ letterSpacing: '0.22em', textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>
                      <span className="inline-block transform -skew-x-6 text-sky-400">{captchaCode.slice(0, 2)}</span>
                      <span className="inline-block transform skew-x-3 text-amber-300">{captchaCode.slice(2, 4)}</span>
                      <span className="inline-block transform -skew-x-3 text-emerald-400">{captchaCode.slice(4, 6)}</span>
                    </div>

                    {/* Refresh Button */}
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="relative z-10 ml-2 p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition duration-150 active:rotate-180"
                      title="Refresh CAPTCHA"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Captcha Input Field */}
                  <input
                    type="text"
                    required
                    name="captchaInput"
                    autoComplete="off"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="appearance-none block w-full px-4 py-2.5 bg-white/60 border border-white/80 placeholder-slate-500 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/90 text-sm font-bold tracking-wider transition shadow-sm backdrop-blur-md"
                    placeholder="Enter Code"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.99] transition duration-150 flex justify-center items-center shadow-md shadow-sky-600/20"
              >
                Sign In
              </button>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={handleOpenRegistration}
                className="text-sm font-bold text-sky-800 hover:text-sky-950 transition underline underline-offset-4 cursor-pointer hover:scale-105 transition-transform"
              >
                Registration
              </button>
            </div>
          </form>

        </div>

        {/* Floating Registration Modal Window */}
        {showRegistrationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in select-none">
            <div className="relative max-w-xl md:max-w-2xl w-full p-8 md:p-10 bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl text-slate-900">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-sky-100 text-sky-700 rounded-2xl">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-wide">
                      User Registration
                    </h3>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      MMRCL NECPL PMIS Portal Account Creation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRegistrationModal(false)}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Pre-Authorization Notice */}
              <div className="mb-4 bg-sky-50/80 border border-sky-200 rounded-2xl p-3 text-xs text-sky-950 flex items-start space-x-2.5 shadow-2xs">
                <Info className="h-4 w-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <div className="leading-snug">
                  <span className="font-bold text-sky-900">Pre-Registration Required:</span>
                  <span className="text-sky-800 ml-1">
                    Only Email IDs pre-authorized by the Admin can register and create a password.
                  </span>
                </div>
              </div>

              {regErrorMsg && (
                <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs flex items-center shadow-sm">
                  <AlertTriangle className="h-4 w-4 mr-2 flex-shrink-0 text-rose-600" />
                  <span>{regErrorMsg}</span>
                </div>
              )}

              {regSuccessMsg && (
                <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 p-3.5 rounded-xl text-xs flex items-center shadow-sm">
                  <CheckCircle2 className="h-4 w-4 mr-2 flex-shrink-0 text-emerald-600" />
                  <span>{regSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleRegistrationSubmit} className="space-y-5">
                {/* Box 1: Email ID */}
                <div>
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                    Email ID / User ID
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="appearance-none block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                      placeholder="Enter your Email ID or User ID"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Box 2: Create Password */}
                <div>
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                    Create Password
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="appearance-none block w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                      placeholder="••••••••"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4 w-4" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                    >
                      {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Box 3: Confirm Password */}
                <div>
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="appearance-none block w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                      placeholder="••••••••"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4 w-4" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                    >
                      {showRegConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit & Cancel Buttons */}
                <div className="flex space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowRegistrationModal(false)}
                    className="w-1/3 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={regLoading}
                    className="w-2/3 py-3 px-4 bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-bold rounded-xl text-sm transition flex justify-center items-center shadow-md shadow-sky-600/20"
                  >
                    {regLoading ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      'Submit'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Unauthorized Registration Alert Popup Modal */}
        {showUnauthorizedPopup && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in select-none">
            <div className="relative max-w-md w-full p-6 md:p-8 bg-white/95 backdrop-blur-2xl rounded-3xl border border-rose-200 shadow-2xl text-slate-900 text-center">
              {/* Close Button top-right */}
              <button
                type="button"
                onClick={() => setShowUnauthorizedPopup(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Warning Shield Icon */}
              <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center mb-4 shadow-sm">
                <ShieldAlert className="h-9 w-9 text-rose-600" />
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">
                Registration Not Authorized
              </h3>
              <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-4">
                Access Restricted — Pre-Registration Required
              </p>

              {/* Email Attempt Display */}
              <div className="mb-4 inline-block px-3.5 py-1.5 bg-slate-100 rounded-xl border border-slate-200 font-mono text-xs font-bold text-slate-800 break-all max-w-full">
                {unauthorizedEmailAttempt || regEmail}
              </div>

              {/* Explanation Note */}
              <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 text-left text-xs text-amber-950 leading-relaxed mb-5 space-y-2">
                <p className="font-bold text-amber-900 flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-1.5 flex-shrink-0 text-amber-600" />
                  This Email ID is not registered in the system.
                </p>
                <p className="text-slate-700 font-semibold">
                  Please get your email registered by the Admin first.
                </p>
                <p className="text-slate-600">
                  In accordance with the portal's security policy, only pre-authorized users are permitted to create an account and password. Once your email is added to the system, you will be able to register.
                </p>
              </div>

              {/* Policy Contact Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 mb-6 flex items-center justify-between">
                <span className="font-bold text-slate-700">Access Policy:</span>
                <span className="font-semibold text-sky-700 select-none">Contact Portal Administrator</span>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => setShowUnauthorizedPopup(false)}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition shadow-lg shadow-slate-900/20 active:scale-[0.98]"
              >
                Understood / Close
              </button>
            </div>
          </div>
        )}

        {/* Forgot Password Modal (3-Step OTP Workflow) */}
        {showForgotPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in select-none">
            <div className="relative max-w-xl md:max-w-2xl w-full p-8 md:p-10 bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl text-slate-900">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-sky-100 text-sky-700 rounded-2xl">
                    <KeyRound className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-wide">
                      Reset Account Password
                    </h3>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      MMRCL NECPL PMIS Security Recovery
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForgotPasswordModal(false)}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Error & Success Messages */}
              {forgotErrorMsg && (
                <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs flex items-center shadow-sm">
                  <AlertTriangle className="h-4 w-4 mr-2 flex-shrink-0 text-rose-600" />
                  <span>{forgotErrorMsg}</span>
                </div>
              )}

              {forgotSuccessMsg && (
                <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 p-3.5 rounded-xl text-xs flex items-center shadow-sm">
                  <CheckCircle2 className="h-4 w-4 mr-2 flex-shrink-0 text-emerald-600" />
                  <span>{forgotSuccessMsg}</span>
                </div>
              )}

              {/* STEP 1: Enter Registered Email */}
              {forgotStep === 1 && (
                <form onSubmit={handleForgotStep1Submit} className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                      User ID / Registered Email
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="appearance-none block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                        placeholder="Enter Registered Email ID (e.g. user@mmrcl.com or User ID)"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Mail className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowForgotPasswordModal(false)}
                      className="w-1/3 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={forgotLoading}
                      className="w-2/3 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm transition flex justify-center items-center shadow-md shadow-sky-600/20"
                    >
                      {forgotLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : 'Submit'}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2: Enter 5-Digit OTP & 2-Minute Timer */}
              {forgotStep === 2 && (
                <form onSubmit={handleForgotStep2Submit} className="space-y-6">
                  <div className="bg-sky-50/80 border border-sky-200 p-4 rounded-2xl text-xs text-sky-900 space-y-1">
                    <p className="font-bold text-sm text-sky-950">OTP Verification Code Sent</p>
                    <p>A 5-digit OTP verification code was sent to <strong className="text-slate-900">{forgotEmail}</strong>.</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                        Enter 5-Digit OTP Code
                      </label>

                      {/* Live 2-Minute Countdown Timer & Resend Link */}
                      <div className="flex items-center space-x-2 text-xs">
                        <span className={`font-mono font-bold px-2 py-0.5 rounded-lg border ${otpExpired ? 'bg-rose-100 text-rose-700 border-rose-300' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                          <Clock className="inline h-3 w-3 mr-1" />
                          {formatTimer(otpTimerSeconds)}
                        </span>
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          disabled={forgotLoading}
                          className="font-bold text-sky-700 hover:text-sky-900 underline underline-offset-2 transition cursor-pointer"
                        >
                          Resend OTP
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        required
                        maxLength={5}
                        value={forgotOtp}
                        onChange={(e) => setForgotOtp(e.target.value.replace(/\D/g, ''))}
                        className="appearance-none block w-full text-center tracking-[0.5em] py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-lg font-mono font-bold transition"
                        placeholder="•••••"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setForgotStep(1)}
                      className="w-1/3 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={forgotLoading}
                      className="w-2/3 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm transition flex justify-center items-center shadow-md shadow-sky-600/20"
                    >
                      {forgotLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : 'Submit'}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Set New Password (3 Boxes: Mail ID, New Password, Confirm Password) */}
              {forgotStep === 3 && (
                <form onSubmit={handleForgotStep3Submit} className="space-y-5">
                  {/* Box 1: Registered Email ID */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                      Email ID / User ID
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        disabled
                        value={forgotEmail}
                        className="appearance-none block w-full pl-10 pr-4 py-3 bg-slate-100 border border-slate-200 text-slate-700 font-bold rounded-xl text-sm select-none"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Mail className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  {/* Box 2: New Password */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showForgotNewPass ? 'text' : 'password'}
                        required
                        value={forgotNewPassword}
                        onChange={(e) => setForgotNewPassword(e.target.value)}
                        className="appearance-none block w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                        placeholder="••••••••"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Lock className="h-4 w-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowForgotNewPass(!showForgotNewPass)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                      >
                        {showForgotNewPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Box 3: Confirm Password */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={showForgotConfirmPass ? 'text' : 'password'}
                        required
                        value={forgotConfirmPassword}
                        onChange={(e) => setForgotConfirmPassword(e.target.value)}
                        className="appearance-none block w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                        placeholder="••••••••"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Lock className="h-4 w-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowForgotConfirmPass(!showForgotConfirmPass)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                      >
                        {showForgotConfirmPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit & Cancel Buttons */}
                  <div className="flex space-x-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowForgotPasswordModal(false)}
                      className="w-1/3 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={forgotLoading}
                      className="w-2/3 py-3 px-4 bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-bold rounded-xl text-sm transition flex justify-center items-center shadow-md shadow-sky-600/20"
                    >
                      {forgotLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : 'Submit'}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}
      </div>
    );
  }

  const getStructureBadge = (category) => {
    if (!category || category === '-') return null;
    const catLower = category.toLowerCase();
    if (catLower.includes('project 1') || catLower.includes('phase 1') || catLower.includes('metro bhawan')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-sky-100 text-sky-800 border border-sky-200 whitespace-nowrap shadow-2xs flex-shrink-0">
          Project 1 (Metro Bhawan)
        </span>
      );
    }
    if (catLower.includes('project 2') || catLower.includes('phase 2') || catLower.includes('executive staff')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 whitespace-nowrap shadow-2xs flex-shrink-0">
          Project 2 (Ex. Staff Qtr)
        </span>
      );
    }
    if (catLower.includes('project 3') || catLower.includes('phase 3') || catLower.includes('non-executive staff') || catLower.includes('dharavi')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-200 whitespace-nowrap shadow-2xs flex-shrink-0">
          Project 3 (Non-Ex. Staff Qtr)
        </span>
      );
    }
    if (catLower.includes('overall')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200 whitespace-nowrap shadow-2xs flex-shrink-0">
          Overall Project
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap shadow-2xs flex-shrink-0">
        {category}
      </span>
    );
  };

  const KNOWN_USERS_MAP = {
    // PMC Quality
    'quality_pmc': 'PMC Quality Team',
    'qualitypmc123@gmail.com': 'PMC Quality Team',
    'qualitypmc123': 'PMC Quality Team',
    'pmc quality': 'PMC Quality Team',

    // PMC Safety
    'safety_pmc': 'PMC Safety Team',
    'pmcsafety30@gmail.com': 'PMC Safety Team',
    'pmcsafety30': 'PMC Safety Team',
    'pmc safety': 'PMC Safety Team',

    // MMRCL Safety
    'safety_mmrcl': 'MMRCL Safety Team',
    'safety.mmrc@mmrcl.com': 'MMRCL Safety Team',
    'safety.mmrc': 'MMRCL Safety Team',
    'mmrcl safety': 'MMRCL Safety Team',

    // PMC Office (Project Management Consultant)
    '6aa1557549bc1d2d7ad294fa': 'PMC Office',
    'pmc_mmrcl': 'PMC Office',
    'pmc@mmrcl.com': 'PMC Office',
    'pmc office': 'PMC Office',

    // PMC & Architect
    '6a7c3e794d6880f31cafb5ab': 'PMC & Architect',
    'pmc': 'PMC & Architect',
    'pmc & architect': 'PMC & Architect',

    // Architect Office
    '6aa1557549bc1d2d7ad294f7': 'Architect Office',
    'arch_mmrcl': 'Architect Office',
    'architect@mmrcl.com': 'Architect Office',
    'architect office': 'Architect Office',

    // Coordination MMRCL
    '6aa1557549bc1d2d7ad294fd': 'coordination.mmrcl',
    'coordination.mmrcl': 'coordination.mmrcl',
    'coordination@mmrcl.com': 'coordination.mmrcl',
    'coordination.mmrcl@gmail.com': 'coordination.mmrcl',
    'coordination': 'coordination.mmrcl',

    // NECPL (Navin / Contractor)
    '6a7c3e794d6880f31cafb5a5': 'NECPL',
    'necpl': 'NECPL',
    'necpl@gmail.com': 'NECPL',

    // MMRCL (Main Employer Office)
    '6a7c3e794d6880f31cafb5a8': 'MMRCL',
    'mmrcl': 'MMRCL',

    // Contractor & Engineer
    '6a795a6bf07faef2a601bf6c': 'Contractor',
    'contractor': 'Contractor',
    '6a795a6bf07faef2a601bf6f': 'Engineer',
    'engineer': 'Engineer',
    '6a795a6bf07faef2a601bf72': 'Employer Rep (MMRCL Main Office)',
    'employer': 'Employer Rep (MMRCL Main Office)',

    // Official MMRCL Officers
    '6aa1557449bc1d2d7ad294d6': 'Md Aasim Sulaiman',
    '6aa1557449bc1d2d7ad294d9': 'Mr Rajesh Patil',
    '6aa1557449bc1d2d7ad294dc': 'Mr Sachin Aher',
    '6aa1557449bc1d2d7ad294df': 'Mr Vikrant Tewathia',
    '6aa1557549bc1d2d7ad294e2': 'Dr Vishwas Ajnalkar',
    '6aa1557549bc1d2d7ad294e5': 'Cdr Ashish Saxena',
    '6aa1557549bc1d2d7ad294e8': 'Ms Neha Bhoi',
    '6aa1557549bc1d2d7ad294eb': 'Mr Rajeev Kumar',
    '6aa1557549bc1d2d7ad294ee': 'Mr Sudhir Sahare',
    '6aa1557549bc1d2d7ad294f1': 'Mr Rutesh Jadhav',
    '6aa1557549bc1d2d7ad294f4': 'Mr Sumit Patil',

    // Nyati users
    '6aa27de431b911923029e0b2': 'nyatigroup1997',
    '6aa27ed631b911923029e0cb': 'sumit.verma',
    '6aa29f4bbf5ad990eb2910e5': 'sv0572001',
    'vinod.nemade@nyatigroup.com': 'vinod.nemade',
    'vinod.nemade': 'vinod.nemade',
    'vinod nemade': 'vinod.nemade',
    'aupadhyay@fpindia.com': 'AUpadhyay',
    'aupadhyay': 'AUpadhyay',
  };

  const formatUploaderName = (item) => {
    if (!item) return 'coordination.mmrcl';

    // Helper to check against known static map
    const checkKnownMap = (val) => {
      if (!val) return null;
      const key = val.toString().trim().toLowerCase();
      if (KNOWN_USERS_MAP[key]) return KNOWN_USERS_MAP[key];
      return null;
    };

    // Helper to match against allUsersList or currentUser
    const checkDynamicUsers = (val) => {
      if (!val) return null;
      const strVal = val.toString().trim();
      const lower = strVal.toLowerCase();

      if (currentUser) {
        if (
          (currentUser._id && currentUser._id.toString() === strVal) ||
          (currentUser.id && currentUser.id.toString() === strVal) ||
          (currentUser.userId && currentUser.userId.toLowerCase() === lower) ||
          (currentUser.email && currentUser.email.toLowerCase() === lower)
        ) {
          return currentUser.name || currentUser.userId || currentUser.email;
        }
      }

      if (allUsersList && allUsersList.length > 0) {
        const matched = allUsersList.find(u =>
          (u._id && u._id.toString() === strVal) ||
          (u.id && u.id.toString() === strVal) ||
          (u.userId && u.userId.toLowerCase() === lower) ||
          (u.name && u.name.toLowerCase() === lower) ||
          (u.email && u.email.toLowerCase() === lower)
        );
        if (matched) {
          const mName = matched.name || matched.userId || matched.organization;
          if (mName && mName.toLowerCase() !== 'user') return mName;
        }
      }
      return null;
    };

    // 1. If populated user object
    if (typeof item.uploadedBy === 'object' && item.uploadedBy !== null) {
      if (item.uploadedBy._id) {
        const mapped = checkKnownMap(item.uploadedBy._id);
        if (mapped) return mapped;
      }
      if (item.uploadedBy.userId) {
        const mapped = checkKnownMap(item.uploadedBy.userId);
        if (mapped) return mapped;
      }
      if (item.uploadedBy.email) {
        const mapped = checkKnownMap(item.uploadedBy.email);
        if (mapped) return mapped;
      }
      const dyn = checkDynamicUsers(item.uploadedBy._id || item.uploadedBy.userId || item.uploadedBy.email);
      if (dyn && dyn.toLowerCase() !== 'user') return dyn;
      const objName = item.uploadedBy.name || item.uploadedBy.userId || item.uploadedBy.organization || item.uploadedBy.email;
      if (objName && objName.toLowerCase() !== 'user') return objName;
    }

    // 2. If uploadedBy is a string (ObjectId or username)
    if (typeof item.uploadedBy === 'string' && item.uploadedBy.trim()) {
      const val = item.uploadedBy.trim();
      // First check static map
      const mapped = checkKnownMap(val);
      if (mapped) return mapped;

      // Check current user or allUsersList
      const dyn = checkDynamicUsers(val);
      if (dyn && dyn.toLowerCase() !== 'user') return dyn;

      // Check if it's a direct role name (e.g. PMC, NECPL, etc.)
      const lower = val.toLowerCase();
      if (lower.includes('pmc')) return 'PMC Office';
      if (lower.includes('coord')) return 'coordination.mmrcl';
      if (lower.includes('necpl')) return 'NECPL';
      if (lower.includes('mmrcl')) return 'MMRCL';
      if (!/^[0-9a-fA-F]{24}$/.test(val) && lower !== 'user') return val;
    }

    // 3. If uploadedByName is set
    if (item.uploadedByName && item.uploadedByName.toLowerCase() !== 'user') {
      const mapped = checkKnownMap(item.uploadedByName);
      if (mapped) return mapped;
      const lower = item.uploadedByName.toLowerCase();
      if (lower.includes('pmc')) return 'PMC Office';
      if (lower.includes('coord')) return 'coordination.mmrcl';
      if (lower.includes('necpl')) return 'NECPL';
      return item.uploadedByName;
    }

    // 4. If uploader property is set
    if (item.uploader && item.uploader.toLowerCase() !== 'user') {
      const mapped = checkKnownMap(item.uploader);
      if (mapped) return mapped;
      const lower = item.uploader.toLowerCase();
      if (lower.includes('pmc')) return 'PMC Office';
      if (lower.includes('coord')) return 'coordination.mmrcl';
      if (lower.includes('necpl')) return 'NECPL';
      return item.uploader;
    }

    // 5. Check Folder context
    if (item.folder && tenderFolders && tenderFolders.length > 0) {
      const folderObj = tenderFolders.find(f => (f._id || f.id)?.toString() === item.folder.toString() || f.name === item.folder);
      if (folderObj && folderObj.name) {
        const fUpper = folderObj.name.toUpperCase();
        if (fUpper.includes('PMC') || fUpper.includes('ARCHITECT')) return 'PMC & Architect';
        if (fUpper.includes('NECPL')) return 'NECPL';
        if (fUpper.includes('COORDINATION')) return 'coordination.mmrcl';
        if (fUpper.includes('MMRCL')) return 'MMRCL';
        if (fUpper.includes('ENGINEER')) return 'Engineer';
        if (fUpper.includes('CONTRACTOR')) return 'Contractor';
        if (fUpper.includes('MOM') || fUpper.includes('MINUTES') || fUpper.includes('AGENDA')) return 'PMC Office';
        if (fUpper.includes('LETTERS TO NYATI') || fUpper.includes('LETTER TO NYATI') || fUpper.includes('NYATI')) return 'PMC Office';
        if (fUpper.includes('PROGRESS REPORT') || fUpper.includes('METHOD STATEMENT') || fUpper.includes('INTERFACE') || fUpper.includes('MONITORING') || fUpper.includes('DPR') || fUpper.includes('DLR')) return 'PMC Office';
      }
    }

    // 6. Check document title or filename
    const combinedTitle = ((item.name || '') + ' ' + (item.originalName || '')).toUpperCase();
    if (combinedTitle.includes('BY NECPL') || combinedTitle.includes('BY_NECPL')) return 'NECPL';
    if (combinedTitle.includes('BY PMC') || combinedTitle.includes('BY_PMC') || combinedTitle.includes('PMC') || combinedTitle.includes('_SPA_') || combinedTitle.includes('-SPA-') || combinedTitle.includes(' SPA ')) return 'PMC Office';
    if (combinedTitle.includes('BY MMRCL') || combinedTitle.includes('BY_MMRCL')) return 'MMRCL';
    if (combinedTitle.includes('COORDINATION')) return 'coordination.mmrcl';
    if (combinedTitle.includes('MOM') || combinedTitle.includes('MINUTES')) return 'PMC Office';
    if (combinedTitle.includes('SAFETY COMPLIANCE') || combinedTitle.includes('COMPLIANCE WITH MMRCL')) return 'PMC Office';
    if (combinedTitle.includes('KICKOFF') || combinedTitle.includes('VIOLATION')) return 'PMC Office';

    // 7. Section & Folder Context Fallbacks
    const sec = (item.section || getApiSectionName(activeSection) || activeSection || '').toString().toLowerCase();
    const fStr = (item.folder || '').toString().toUpperCase();

    // Check if in Site Monitoring & Control / Project Details (monitor)
    if (
      sec === 'monitor' ||
      sec.includes('monitor') ||
      activeSection === 'Site Monitoring & Control' ||
      activeSection === 'Project Details' ||
      fStr.includes('MOM') ||
      fStr.includes('MINUTES') ||
      fStr.includes('AGENDA') ||
      fStr.includes('NYATI')
    ) {
      // In Site Monitoring & Control, PMC Office is the Monitoring Consultant who uploads monitoring documents, compliance letters, MOMs, and progress reports
      return 'PMC Office';
    }

    if (sec === 'tender' || activeSection === 'Tender Documents') {
      return 'coordination.mmrcl';
    }

    if (sec === 'rfi' || activeSection === 'RFI Register' || activeSection === 'RFI') {
      return 'NECPL';
    }

    if (sec === 'quality' || activeSection === 'Quality Management' || sec === 'ehs' || activeSection === 'Environment, Health, and Safety (EHS)') {
      return 'PMC Office';
    }

    if (sec === 'drawing' || activeSection === 'Project Drawings') {
      return 'coordination.mmrcl';
    }

    if (sec === 'contractual' || activeSection === 'Contractual Documents') {
      if (fStr.includes('PMC') || fStr.includes('ARCHITECT')) return 'PMC & Architect';
      if (fStr.includes('NECPL')) return 'NECPL';
      if (fStr.includes('MMRCL')) return 'MMRCL';
      return 'coordination.mmrcl';
    }

    if (fStr.includes('PMC')) return 'PMC Office';
    if (fStr.includes('NECPL')) return 'NECPL';

    // Default clean fallback
    return 'coordination.mmrcl';
  };

  const topNavSections = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'details', name: 'Project Details', icon: Building },
    { id: 'tender', name: 'Tender Documents', icon: FileText },
    { id: 'contractual', name: 'Contractual Documents', icon: FileCheck },
    { id: 'ra_bill', name: 'RA Bill Tax Invoice', icon: ReceiptIndianRupee },
  ];

  const projectStructuresList = [
    {
      id: 'over_all_project',
      name: 'Overall Project',
      defaultClass: 'bg-indigo-100/90 hover:bg-indigo-200 text-indigo-950 border-indigo-300 shadow-2xs font-bold',
      activeClass: 'bg-indigo-200 text-indigo-950 border-indigo-400 shadow-xs font-extrabold ring-2 ring-indigo-400/60',
      chevronColor: 'text-indigo-700',
      activeModuleStyle: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
      activeModuleIconStyle: 'text-indigo-700',
      hoverBg: 'hover:bg-indigo-100/60',
      pillColor: 'bg-indigo-600'
    },
    {
      id: 'metro_bhavan',
      name: 'Project 1 Metro Bhawan Commercial Andheri',
      defaultClass: 'bg-sky-100/90 hover:bg-sky-200 text-sky-950 border-sky-300 shadow-2xs font-bold',
      activeClass: 'bg-sky-200 text-sky-950 border-sky-400 shadow-xs font-extrabold ring-2 ring-sky-400/60',
      chevronColor: 'text-sky-700',
      activeModuleStyle: 'bg-sky-100 text-sky-900 border-sky-300 font-bold',
      activeModuleIconStyle: 'text-sky-700',
      hoverBg: 'hover:bg-sky-100/60',
      pillColor: 'bg-sky-600'
    },
    {
      id: 'residential_andheri',
      name: 'Project 2 Executive Staff Quarters Residential Andheri',
      defaultClass: 'bg-emerald-100/90 hover:bg-emerald-200 text-emerald-950 border-emerald-300 shadow-2xs font-bold',
      activeClass: 'bg-emerald-200 text-emerald-950 border-emerald-400 shadow-xs font-extrabold ring-2 ring-emerald-400/60',
      chevronColor: 'text-emerald-700',
      activeModuleStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
      activeModuleIconStyle: 'text-emerald-700',
      hoverBg: 'hover:bg-emerald-100/60',
      pillColor: 'bg-emerald-600'
    },
    {
      id: 'residential_dharavi',
      name: 'Project 3 Non-Executive Staff Quarters Residential Dharavi',
      defaultClass: 'bg-amber-100/90 hover:bg-amber-200 text-amber-950 border-amber-300 shadow-2xs font-bold',
      activeClass: 'bg-amber-200 text-amber-950 border-amber-400 shadow-xs font-extrabold ring-2 ring-amber-400/60',
      chevronColor: 'text-amber-700',
      activeModuleStyle: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
      activeModuleIconStyle: 'text-amber-700',
      hoverBg: 'hover:bg-amber-100/60',
      pillColor: 'bg-amber-600'
    },
  ];

  const structureModulesList = [
    { id: 'monitor', name: 'Site Monitoring & Control', icon: BarChart3 },
    { id: 'drawing', name: 'Project Drawings', icon: Compass },
    { id: 'quality', name: 'Quality Management', icon: Award },
    { id: 'ehs', name: 'Environment, Health, and Safety (EHS)', icon: ShieldAlert },
    { id: 'mep', name: 'MEP & IT', icon: Wrench },
    { id: 'registrations', name: 'Project Communication & Letters', icon: ClipboardList },
    { id: 'ncr', name: 'Non-Conformance Report (NCR)', icon: FileWarning },
    { id: 'rfi', name: 'RFI', icon: FileQuestion },
  ];

  return (
    <div className="min-h-screen flex bg-[#f8f9fa] text-slate-800 font-sans">
      <aside
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
        className={`border-r border-slate-200 bg-white flex flex-col justify-between p-3 sticky top-0 h-screen z-40 select-none flex-shrink-0 transition-all duration-300 ease-in-out relative ${isSidebarExpanded ? 'w-[340px]' : 'w-20'
          }`}
      >
        {/* Floating Sidebar Hover & Toggle Arrow Indicator */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsSidebarPinned(!isSidebarPinned);
          }}
          onMouseEnter={() => setIsSidebarHovered(true)}
          title={isSidebarExpanded ? "Collapse Sidebar" : "Hover or click to expand Sidebar"}
          className="absolute top-1/2 -translate-y-1/2 -right-3.5 z-50 w-7 h-7 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-sky-600 hover:text-sky-700 hover:bg-sky-50 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer group/arrow"
        >
          {isSidebarExpanded ? (
            <ChevronLeft className="h-4 w-4 stroke-[3] transition-transform group-hover/arrow:-translate-x-0.5" />
          ) : (
            <ChevronRight className="h-4 w-4 stroke-[3] transition-transform group-hover/arrow:translate-x-0.5" />
          )}
        </button>
        <div className="space-y-6">
          <div className="flex items-center px-2 py-1.5 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-md text-white flex items-center justify-center flex-shrink-0">
              <FolderKanban className="h-6 w-6" />
            </div>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ml-3 ${isSidebarExpanded ? 'opacity-100 max-w-md' : 'opacity-0 max-w-0 pointer-events-none'}`}>
              <h1 className="text-xs md:text-sm font-bold tracking-tight text-slate-900 leading-tight">
                Project Management<br />Information System (PMIS)
              </h1>
            </div>
          </div>

          <nav className="space-y-1.5 overflow-visible max-h-[calc(100vh-160px)] pr-1 custom-scrollbar">
            {/* Main Top Navigation Items */}
            {topNavSections.map((sec) => {
              const IconComp = sec.icon;
              const isActive = activeSection === sec.name;

              let buttonStyle = 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50 border border-transparent';
              let iconStyle = 'text-slate-400 group-hover:text-slate-600';

              if (isActive) {
                buttonStyle = 'bg-sky-50 text-sky-700 border border-sky-100 font-bold';
                iconStyle = 'text-sky-600';
              }

              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setActiveSection(sec.name);
                    setFolderPath([]);
                    setGeneralDocSearch('');
                    setGeneralDocDateSearch('');
                    setIsSidebarPinned(false);
                    setIsSidebarHovered(false);
                  }}
                  title={!isSidebarExpanded ? sec.name : undefined}
                  className={`w-full flex items-center px-4 py-2.5 rounded-xl text-left text-sm font-semibold tracking-wide transition-all duration-200 relative group ${buttonStyle}`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r bg-sky-500"></span>
                  )}
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <IconComp className={`h-5 w-5 transition-colors duration-200 ${iconStyle}`} />
                  </div>
                  <span className={`whitespace-nowrap truncate transition-all duration-300 ease-in-out ${isSidebarExpanded ? 'opacity-100 max-w-md ml-3' : 'opacity-0 max-w-0 ml-0 pointer-events-none hidden'}`}>
                    {sec.name}
                  </span>
                </button>
              );
            })}
            <div
              className="pt-1.5 space-y-1"
              onMouseEnter={() => setIsProjectStructureHovered(true)}
              onMouseLeave={() => setIsProjectStructureHovered(false)}
            >
              {/* Parent Project Header Button (Matches Top Item Styling) */}
              <button
                type="button"
                onClick={() => {
                  setIsProjectStructureExpanded(!isProjectStructureExpanded);
                }}
                title={!isSidebarExpanded ? "Projects" : undefined}
                className={`w-full flex items-center px-4 py-2.5 rounded-xl text-left text-sm font-semibold tracking-wide transition-all duration-200 border group relative ${isProjectStructureExpanded || isProjectStructureHovered
                  ? 'bg-sky-50/80 text-sky-900 border-sky-100 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50 border-transparent'
                  }`}
              >
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  <Layers className={`h-5 w-5 transition-colors duration-200 ${isProjectStructureExpanded || isProjectStructureHovered ? 'text-sky-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`} />
                </div>
                <span className={`whitespace-nowrap truncate transition-all duration-300 ease-in-out ${isSidebarExpanded ? 'opacity-100 max-w-md ml-3' : 'opacity-0 max-w-0 ml-0 pointer-events-none hidden'}`}>
                  Projects
                </span>
                <div className={`transition-all duration-300 ease-in-out ${isSidebarExpanded ? 'opacity-100 max-w-md ml-auto' : 'opacity-0 max-w-0 ml-0 pointer-events-none hidden'}`}>
                  {isProjectStructureExpanded || isProjectStructureHovered ? (
                    <ChevronDown className="h-4 w-4 text-sky-600 flex-shrink-0 transition-transform duration-200" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-slate-600 flex-shrink-0 transition-transform duration-200" />
                  )}
                </div>
              </button>

              {/* Nested Sub-Groups Level 1: Rendered with smooth height/opacity transition on hover or expand */}
              {isSidebarExpanded && (
                <div
                  className={`pl-2 space-y-1.5 border-l-2 border-slate-200 ml-3.5 transition-all duration-300 ease-in-out ${isProjectStructureExpanded || isProjectStructureHovered
                    ? 'max-h-[600px] opacity-100 mt-1 overflow-visible'
                    : 'max-h-0 opacity-0 mt-0 overflow-hidden pointer-events-none'
                    }`}
                >
                  {projectStructuresList.map((struct, structIdx) => {
                    const currentModulesList = structureModulesList;

                    const isStructActive = activeProjectStructure === struct.name && currentModulesList.some(m => m.name === activeSection);
                    const isNearBottom = structIdx >= 2;

                    return (
                      <div key={struct.id} className="relative group/struct">
                        {/* Sub-Group Header Button */}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveProjectStructure(struct.name);
                            setActiveSection('Site Monitoring & Control');
                            setFolderPath([]);
                            setGeneralDocSearch('');
                            setGeneralDocDateSearch('');
                            setIsSidebarPinned(false);
                            setIsSidebarHovered(false);
                          }}
                          title={!isSidebarExpanded ? struct.name : undefined}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm tracking-wide transition-all duration-150 border ${isStructActive
                            ? struct.activeClass
                            : struct.defaultClass
                            }`}
                        >
                          <span className="whitespace-nowrap truncate transition-all duration-300 ease-in-out">{struct.name}</span>
                          <ChevronRight className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover/struct:translate-x-1 ${struct.chevronColor}`} />
                        </button>

                        {/* Side Flyout Sub-menu (Positioned on the RIGHT of section item with smooth animation) */}
                        <div className={`absolute left-full pl-2.5 z-50 opacity-0 pointer-events-none translate-x-3 scale-95 transition-all duration-200 ease-out group-hover/struct:opacity-100 group-hover/struct:pointer-events-auto group-hover/struct:translate-x-0 group-hover/struct:scale-100 ${isNearBottom ? 'bottom-0 origin-bottom-left' : 'top-0 origin-top-left'}`}>
                          <div className="w-72 bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-2xl border border-slate-200/90 ring-1 ring-slate-900/5 space-y-1 max-h-[85vh] overflow-y-auto custom-scrollbar">
                            <div className="px-3 py-1.5 mb-1 border-b border-slate-100 flex items-center justify-between">
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                {struct.name}
                              </span>
                              <span className={`w-2.5 h-2.5 rounded-full ${struct.pillColor}`}></span>
                            </div>

                            {currentModulesList.map((mod) => {
                              const ModIcon = mod.icon;
                              const isModuleActive = activeSection === mod.name && activeProjectStructure === struct.name;
                              const isRfi = mod.id === 'rfi';
                              const isNcr = mod.id === 'ncr';
                              const sectionHasUnread = isModuleActive && tenderDocs.filter(d => matchesStructure(d, struct.name)).some(hasUnreadRemarks);

                              let buttonStyle = `text-slate-600 hover:text-slate-900 ${struct.hoverBg} border border-transparent`;
                              let iconStyle = 'text-slate-400 group-hover:text-slate-600';

                              if (isModuleActive) {
                                if (isRfi) {
                                  buttonStyle = 'bg-orange-600 text-white border border-orange-700 shadow-md font-bold';
                                  iconStyle = 'text-white';
                                } else if (isNcr) {
                                  buttonStyle = 'bg-yellow-400 text-slate-950 border border-yellow-500 shadow-md font-extrabold';
                                  iconStyle = 'text-slate-950';
                                } else {
                                  buttonStyle = struct.activeModuleStyle;
                                  iconStyle = struct.activeModuleIconStyle;
                                }
                              } else if (isRfi) {
                                buttonStyle = 'bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200/90 shadow-xs font-extrabold';
                                iconStyle = 'text-orange-600';
                              } else if (isNcr) {
                                buttonStyle = 'bg-yellow-50 hover:bg-yellow-100 text-yellow-900 border border-yellow-300 shadow-xs font-bold';
                                iconStyle = 'text-yellow-600';
                              }

                              return (
                                <button
                                  key={mod.id}
                                  onClick={() => {
                                    setActiveProjectStructure(struct.name);
                                    setActiveSection(mod.name);
                                    setFolderPath([]);
                                    setGeneralDocSearch('');
                                    setGeneralDocDateSearch('');
                                    setIsSidebarPinned(false);
                                    setIsSidebarHovered(false);
                                  }}
                                  title={`${struct.name} - ${mod.name}`}
                                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold tracking-wide transition-all duration-150 relative group ${buttonStyle}`}
                                >
                                  <div className="flex items-center space-x-2.5 min-w-0 flex-1 overflow-hidden">
                                    {isModuleActive && (
                                      <span className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r ${isNcr ? 'bg-yellow-500' : isRfi ? 'bg-orange-300' : struct.pillColor}`}></span>
                                    )}
                                    {sectionHasUnread && (
                                      <span className="absolute right-2 top-2.5 flex h-2 w-2" title="New Unread Remark">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                                      </span>
                                    )}
                                    <ModIcon className={`h-4 w-4 flex-shrink-0 transition-colors duration-150 ${iconStyle}`} />
                                    <span className="whitespace-nowrap truncate">{mod.name}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* RFI Register Sidebar Item */}
            <button
              type="button"
              onClick={() => {
                setActiveSection('RFI Register');
                setFolderPath([]);
                setGeneralDocSearch('');
                setGeneralDocDateSearch('');
                setIsSidebarPinned(false);
                setIsSidebarHovered(false);
              }}
              title={!isSidebarExpanded ? "RFI Register" : undefined}
              className={`w-full flex items-center px-4 py-2.5 rounded-xl text-left text-sm font-semibold tracking-wide transition-all duration-200 relative group mt-1.5 ${activeSection === 'RFI Register'
                ? 'bg-orange-100/90 text-orange-950 border border-orange-300 font-extrabold shadow-2xs'
                : 'bg-orange-50/50 text-orange-900 hover:text-orange-950 hover:bg-orange-100/80 border border-orange-200/60 font-semibold'
                }`}
            >
              {activeSection === 'RFI Register' ? (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r bg-orange-500"></span>
              ) : (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r bg-orange-400/70"></span>
              )}
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <FileQuestion className={`h-5 w-5 transition-colors duration-200 ${activeSection === 'RFI Register' ? 'text-orange-600' : 'text-orange-500 group-hover:text-orange-600'
                  }`} />
              </div>
              <span className={`whitespace-nowrap truncate transition-all duration-300 ease-in-out ${isSidebarExpanded ? 'opacity-100 max-w-md ml-3' : 'opacity-0 max-w-0 ml-0 pointer-events-none hidden'}`}>
                RFI Register
              </span>
            </button>
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-3 relative">
          {isSidebarExpanded ? (
            /* EXPANDED FOOTER */
            <div className="flex items-center justify-between px-2 py-1.5 rounded-xl hover:bg-slate-50 transition">
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                {(() => {
                  const logoUrl = getUserLogo(currentUser);
                  if (logoUrl) {
                    return (
                      <div className="h-9 w-9 rounded-full border border-slate-200 bg-white p-0.5 overflow-hidden flex items-center justify-center flex-shrink-0 shadow-sm">
                        <img
                          src={logoUrl}
                          alt={currentUser?.name || 'User Logo'}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </div>
                    );
                  }
                  return (
                    <div className="bg-gradient-to-tr from-sky-500 to-teal-400 h-9 w-9 rounded-full flex items-center justify-center text-white font-bold text-base shadow flex-shrink-0">
                      {getUserDisplayName(currentUser).charAt(0)}
                    </div>
                  );
                })()}
                <div className="text-left min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900 leading-tight truncate" title={getUserDisplayName(currentUser)}>
                    {getUserDisplayName(currentUser)}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1 flex-shrink-0 ml-1">
                {/* Notification Bell Button in Expanded Footer */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowNotificationPanel(!showNotificationPanel)}
                    className="p-2 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition cursor-pointer relative"
                    title="View Document Upload Notifications"
                  >
                    <Bell className="h-5 w-5" />
                    {unviewedUploadsCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-600 text-white text-[9px] font-black items-center justify-center shadow-sm">
                          {unviewedUploadsCount}
                        </span>
                      </span>
                    )}
                  </button>

                  {/* Floating Notifications Dropdown Panel */}
                  {showNotificationPanel && (
                    <div className="absolute left-0 bottom-12 z-[9999] w-88 sm:w-[420px] md:w-[460px] max-w-[90vw] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-left">
                      <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Bell className="h-4 w-4 text-sky-400" />
                          <h4 className="font-bold text-xs">Notifications</h4>
                          {unviewedUploadsCount > 0 && (
                            <span className="px-2 py-0.5 bg-rose-500 text-white rounded-full text-[9px] font-bold">
                              {unviewedUploadsCount} Unread
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {unviewedUploadsCount > 0 && (
                            <button
                              onClick={async (e) => {
                                e.stopPropagation();
                                try {
                                  await generalDocsAPI.markAllNotificationsRead();
                                  await fetchAllUploads();
                                  await fetchGeneralDocs();
                                } catch (err) {
                                  console.error('Failed to mark all notifications read:', err);
                                }
                              }}
                              className="text-[10px] font-bold text-sky-300 hover:text-white transition hover:underline"
                            >
                              Mark all read
                            </button>
                          )}
                          <button
                            onClick={() => setShowNotificationPanel(false)}
                            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 bg-slate-50/50">
                        {allRecentUploads.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 space-y-2">
                            <Bell className="h-8 w-8 mx-auto text-slate-300 stroke-1" />
                            <p className="text-xs font-semibold">No recent activity notifications</p>
                          </div>
                        ) : (
                          allRecentUploads.map((item) => {
                            const isUnviewed = isDocumentUnviewed(item);
                            const uploader = formatUploaderName(item.docRef || item) || item.uploader || 'coordination.mmrcl';
                            const folderDisplayName = item.folderName || item.folder || 'Root Folder';
                            const eventType = item.type || 'upload';

                            let typeBadge = (
                              <span className="px-1.5 py-0.2 bg-emerald-600 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                                {item.isSubDoc ? 'REVISION / SUB-FILE' : 'NEW FILE'}
                              </span>
                            );
                            let IconComponent = FileText;
                            let iconBg = isUnviewed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500';

                            if (eventType === 'remark') {
                              typeBadge = (
                                <span className="px-1.5 py-0.2 bg-amber-500 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                                  REMARK
                                </span>
                              );
                              IconComponent = MessageSquare;
                              iconBg = isUnviewed ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500';
                            } else if (eventType === 'approval') {
                              typeBadge = (
                                <span className="px-1.5 py-0.2 bg-sky-600 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                                  APPROVED
                                </span>
                              );
                              IconComponent = CheckCircle2;
                              iconBg = isUnviewed ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-500';
                            }

                            return (
                              <div
                                key={item._id}
                                onClick={() => handleSelectNotification(item)}
                                className={`p-3.5 hover:bg-sky-50/80 cursor-pointer transition flex items-start space-x-3 group ${isUnviewed ? 'bg-sky-50/60 border-l-4 border-l-sky-500' : 'bg-white'}`}
                              >
                                <div className={`p-2 rounded-xl flex-shrink-0 mt-0.5 ${iconBg}`}>
                                  <IconComponent className="h-4 w-4" />
                                </div>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                  <div className="flex items-start justify-between gap-1.5">
                                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-sky-600 truncate flex-1 min-w-0" title={item.title || item.name}>
                                      {item.title || item.name}
                                    </h5>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                      <span className="text-[10px] text-slate-900 font-semibold whitespace-nowrap" title={new Date(item.createdAt || item.uploadedAt).toLocaleString()}>
                                        {new Date(item.createdAt || item.uploadedAt).toLocaleDateString()} {new Date(item.createdAt || item.uploadedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                      </span>
                                      {typeBadge}
                                    </div>
                                  </div>

                                  {item.originalName && item.originalName !== (item.title || item.name) && (
                                    <div className="text-[10px] text-slate-900 font-medium truncate flex items-center gap-1" title={item.originalName}>
                                      <FileText className="h-3 w-3 text-slate-600 flex-shrink-0" />
                                      <span className="truncate">{item.originalName}</span>
                                    </div>
                                  )}

                                  {eventType === 'remark' && item.remarkText && (
                                    <p className="text-[11px] text-amber-900 font-medium bg-amber-50 p-1.5 rounded border border-amber-200/60 line-clamp-2">
                                      💬 "{item.remarkText}"
                                    </p>
                                  )}

                                  {uploader && (
                                    <div className="text-[10px] text-slate-900 font-medium flex items-center gap-1.5" title={`Uploaded by: ${uploader}`}>
                                      <User className="h-3 w-3 text-sky-600 flex-shrink-0" />
                                      <span>
                                        {eventType === 'remark' ? 'Remark by: ' : eventType === 'approval' ? 'Approved by: ' : 'Uploaded by: '}
                                        <strong className="font-bold text-slate-900">{uploader}</strong>
                                      </span>
                                    </div>
                                  )}

                                  {(() => {
                                    const pathParts = [
                                      (item.category && item.category !== '-' && item.category !== 'null' && item.category !== item.section) ? item.category : null,
                                      item.section || 'General',
                                      folderDisplayName
                                    ].filter(Boolean);
                                    const fullPath = pathParts.join(' / ');

                                    return (
                                      <div className="pt-0.5">
                                        <div
                                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200/60 text-slate-900 rounded-lg font-semibold border border-slate-300 text-[10px] flex items-start gap-1.5 w-full break-words leading-relaxed"
                                          title={fullPath}
                                        >
                                          <Folder className="h-3 w-3 text-sky-600 flex-shrink-0 mt-0.5" />
                                          <span className="break-words flex-1 min-w-0 font-semibold">{fullPath}</span>
                                        </div>
                                      </div>
                                    );
                                  })()}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer flex-shrink-0"
                  title="Sign Out"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          ) : (
            /* COLLAPSED FOOTER: Avatar only + notification badge trigger */
            <div className="flex justify-center items-center py-1.5 relative">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotificationPanel(!showNotificationPanel)}
                  className="relative block rounded-full focus:outline-none focus:ring-2 focus:ring-sky-400 group cursor-pointer"
                  title={unviewedUploadsCount > 0 ? `${unviewedUploadsCount} Unread Notifications` : "Notifications & User Profile"}
                >
                  {(() => {
                    const logoUrl = getUserLogo(currentUser);
                    if (logoUrl) {
                      return (
                        <div className="h-10 w-10 rounded-full border border-slate-200 bg-white p-0.5 overflow-hidden flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition">
                          <img
                            src={logoUrl}
                            alt={currentUser?.name || 'User Logo'}
                            className="h-full w-full object-contain rounded-full"
                          />
                        </div>
                      );
                    }
                    return (
                      <div className="bg-gradient-to-tr from-sky-500 to-teal-400 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-base shadow flex-shrink-0 group-hover:scale-105 transition">
                        {(currentUser?.name ? currentUser.name.split(' (')[0] : currentUser?.userId || 'User').charAt(0)}
                      </div>
                    );
                  })()}

                  {unviewedUploadsCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-600 text-white text-[9px] font-black items-center justify-center shadow-sm">
                        {unviewedUploadsCount}
                      </span>
                    </span>
                  )}
                </button>

                {showNotificationPanel && (
                  <div className="absolute left-0 bottom-12 z-[9999] w-88 sm:w-[420px] md:w-[460px] max-w-[90vw] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-left">
                    <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bell className="h-4 w-4 text-sky-400" />
                        <h4 className="font-bold text-xs">Notifications</h4>
                        {unviewedUploadsCount > 0 && (
                          <span className="px-2 py-0.5 bg-rose-500 text-white rounded-full text-[9px] font-bold">
                            {unviewedUploadsCount} Unread
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {unviewedUploadsCount > 0 && (
                          <button
                            onClick={async (e) => {
                              e.stopPropagation();
                              try {
                                await generalDocsAPI.markAllNotificationsRead();
                                await fetchAllUploads();
                                await fetchGeneralDocs();
                              } catch (err) {
                                console.error('Failed to mark all notifications read:', err);
                              }
                            }}
                            className="text-[10px] font-bold text-sky-300 hover:text-white transition hover:underline"
                          >
                            Mark all read
                          </button>
                        )}
                        <button
                          onClick={() => setShowNotificationPanel(false)}
                          className="p-1 text-slate-400 hover:text-white rounded-lg transition"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 bg-slate-50/50">
                      {allRecentUploads.length === 0 ? (
                        <div className="p-8 text-center text-slate-400 space-y-2">
                          <Bell className="h-8 w-8 mx-auto text-slate-300 stroke-1" />
                          <p className="text-xs font-semibold">No recent activity notifications</p>
                        </div>
                      ) : (
                        allRecentUploads.map((item) => {
                          const isUnviewed = isDocumentUnviewed(item);
                          const uploader = formatUploaderName(item.docRef || item) || item.uploader || 'coordination.mmrcl';
                          const folderDisplayName = item.folderName || item.folder || 'Root Folder';
                          const eventType = item.type || 'upload';

                          let typeBadge = (
                            <span className="px-1.5 py-0.2 bg-emerald-600 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                              {item.isSubDoc ? 'REVISION / SUB-FILE' : 'NEW FILE'}
                            </span>
                          );
                          let IconComponent = FileText;
                          let iconBg = isUnviewed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500';

                          if (eventType === 'remark') {
                            typeBadge = (
                              <span className="px-1.5 py-0.2 bg-amber-500 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                                REMARK
                              </span>
                            );
                            IconComponent = MessageSquare;
                            iconBg = isUnviewed ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500';
                          } else if (eventType === 'approval') {
                            typeBadge = (
                              <span className="px-1.5 py-0.2 bg-sky-600 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm">
                                APPROVED
                              </span>
                            );
                            IconComponent = CheckCircle2;
                            iconBg = isUnviewed ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-500';
                          }

                          return (
                            <div
                              key={item._id}
                              onClick={() => handleSelectNotification(item)}
                              className={`p-3.5 hover:bg-sky-50/80 cursor-pointer transition flex items-start space-x-3 group ${isUnviewed ? 'bg-sky-50/60 border-l-4 border-l-sky-500' : 'bg-white'}`}
                            >
                              <div className={`p-2 rounded-xl flex-shrink-0 mt-0.5 ${iconBg}`}>
                                <IconComponent className="h-4 w-4" />
                              </div>
                              <div className="flex-1 min-w-0 space-y-1.5">
                                <div className="flex items-start justify-between gap-1.5">
                                  <h5 className="text-xs font-bold text-slate-900 group-hover:text-sky-600 truncate flex-1 min-w-0" title={item.title || item.name}>
                                    {item.title || item.name}
                                  </h5>
                                  <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <span className="text-[10px] text-slate-900 font-semibold whitespace-nowrap" title={new Date(item.createdAt || item.uploadedAt).toLocaleString()}>
                                      {new Date(item.createdAt || item.uploadedAt).toLocaleDateString()} {new Date(item.createdAt || item.uploadedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                    {typeBadge}
                                  </div>
                                </div>

                                {item.originalName && item.originalName !== (item.title || item.name) && (
                                  <div className="text-[10px] text-slate-900 font-medium truncate flex items-center gap-1" title={item.originalName}>
                                    <FileText className="h-3 w-3 text-slate-600 flex-shrink-0" />
                                    <span className="truncate">{item.originalName}</span>
                                  </div>
                                )}

                                {eventType === 'remark' && item.remarkText && (
                                  <p className="text-[11px] text-amber-900 font-medium bg-amber-50 p-1.5 rounded border border-amber-200/60 line-clamp-2">
                                    💬 "{item.remarkText}"
                                  </p>
                                )}

                                {uploader && (
                                  <div className="text-[10px] text-slate-900 font-medium flex items-center gap-1.5" title={`Uploaded by: ${uploader}`}>
                                    <User className="h-3 w-3 text-sky-600 flex-shrink-0" />
                                    <span>
                                      {eventType === 'remark' ? 'Remark by: ' : eventType === 'approval' ? 'Approved by: ' : 'Uploaded by: '}
                                      <strong className="font-bold text-slate-900">{uploader}</strong>
                                    </span>
                                  </div>
                                )}

                                {(() => {
                                  const pathParts = [
                                    (item.category && item.category !== '-' && item.category !== 'null' && item.category !== item.section) ? item.category : null,
                                    item.section || 'General',
                                    folderDisplayName
                                  ].filter(Boolean);
                                  const fullPath = pathParts.join(' / ');

                                  return (
                                    <div className="pt-0.5">
                                      <div
                                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200/60 text-slate-900 rounded-lg font-semibold border border-slate-300 text-[10px] flex items-start gap-1.5 w-full break-words leading-relaxed"
                                        title={fullPath}
                                      >
                                        <Folder className="h-3 w-3 text-sky-600 flex-shrink-0 mt-0.5" />
                                        <span className="break-words flex-1 min-w-0 font-semibold">{fullPath}</span>
                                      </div>
                                    </div>
                                  );
                                })()}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">


        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          {activeSection === 'Dashboard' ? (
            <div className="space-y-6 w-full max-w-[99%] mx-auto animate-fade-in text-slate-700">

              {/* Welcome Banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-sky-950 p-8 rounded-2xl shadow-lg border border-slate-800">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl -ml-16 -mb-16"></div>

                <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
                  <div className="space-y-2">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                      Metro Bhawan & Staff Quarters Project
                    </h2>
                  </div>

                  <div className="flex flex-col items-end text-right text-xs text-slate-400 font-semibold space-y-1">
                    <button
                      onClick={() => setShowContactModal(true)}
                      className="px-4 py-2 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 hover:text-white border border-sky-400/30 hover:border-sky-400/60 rounded-xl text-xs md:text-sm font-bold flex items-center space-x-2 transition duration-200 shadow-sm hover:shadow-md cursor-pointer group"
                      title="View Key Project Contacts"
                    >
                      <PhoneCall className="h-4 w-4 text-sky-400 group-hover:scale-110 transition-transform duration-200" />
                      <span>Contact Details</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Total Documents */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-200 flex items-center space-x-4">
                  <div className="p-3.5 bg-sky-50 text-sky-600 rounded-xl border border-sky-100">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-extrabold text-slate-900 uppercase tracking-wider">Total Documents</span>
                    <span className="text-2xl font-extrabold text-slate-800 tracking-tight">
                      {documents && documents.length > 0 ? documents.length : 18}
                    </span>
                  </div>
                </div>

                {/* Active Locations */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-200 flex items-center space-x-4">
                  <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
                    <Building className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-extrabold text-slate-900 uppercase tracking-wider">Project Sites</span>
                    <span className="text-2xl font-extrabold text-slate-800 tracking-tight">3 Active</span>
                  </div>
                </div>

              </div>

              {/* Progress Graphs Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Construction Site Progress</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Commercial Progress */}
                  {(() => {
                    const radius = 45;
                    const circumference = 2 * Math.PI * radius;
                    const strokeDashoffset = circumference - (commercialProgress / 100) * circumference;

                    let statusText = "Pending Start";
                    let statusBadgeColor = "bg-slate-100 text-slate-600 border-slate-200";
                    if (commercialProgress > 0 && commercialProgress < 100) {
                      statusText = "In Progress";
                      statusBadgeColor = "bg-sky-50 text-sky-700 border-sky-200";
                    } else if (commercialProgress === 100) {
                      statusText = "Completed";
                      statusBadgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
                    }

                    return (
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col items-center space-y-4">
                        <div className="w-full flex justify-between items-center">
                          <span className="font-bold text-slate-800 text-sm tracking-wide">
                            <span className="text-sky-600 font-black mr-1.5">Project 1</span>
                            <span>Metro Bhawan Commercial Andheri</span>
                          </span>
                        </div>

                        {/* SVG Donut Chart */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-slate-100"
                              strokeWidth="8"
                              stroke="currentColor"
                              fill="transparent"
                            />
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-sky-500 transition-all duration-500 ease-out"
                              strokeWidth="8"
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeDashoffset}
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="transparent"
                            />
                          </svg>
                          <div className="absolute text-center">
                            <span className="text-3xl font-extrabold text-slate-800 tracking-tight">{commercialProgress}%</span>
                            <span className="block text-[9px] text-slate-900 font-extrabold uppercase tracking-wider mt-0.5">Progress</span>
                          </div>
                        </div>

                        {/* Progress metric */}
                        <div className="w-full text-center text-xs border-y border-slate-100 py-3 my-1">
                          <span className="text-slate-900 font-extrabold uppercase tracking-wider text-[11px]">Progress: </span>
                          <span className="font-extrabold text-slate-800 text-[13px]">{commercialProgress}%</span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Residential Progress */}
                  {(() => {
                    const radius = 45;
                    const circumference = 2 * Math.PI * radius;
                    const strokeDashoffset = circumference - (residentialProgress / 100) * circumference;

                    let statusText = "Pending Start";
                    let statusBadgeColor = "bg-slate-100 text-slate-600 border-slate-200";
                    if (residentialProgress > 0 && residentialProgress < 100) {
                      statusText = "In Progress";
                      statusBadgeColor = "bg-indigo-50 text-indigo-700 border-indigo-200";
                    } else if (residentialProgress === 100) {
                      statusText = "Completed";
                      statusBadgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
                    }

                    return (
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col items-center space-y-4">
                        <div className="w-full flex justify-between items-center">
                          <span className="font-bold text-slate-800 text-sm tracking-wide">
                            <span className="text-sky-600 font-black mr-1.5">Project 2</span>
                            <span>Executive Staff Quarters Residential Andheri</span>
                          </span>
                        </div>

                        {/* SVG Donut Chart */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-slate-100"
                              strokeWidth="8"
                              stroke="currentColor"
                              fill="transparent"
                            />
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-indigo-500 transition-all duration-500 ease-out"
                              strokeWidth="8"
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeDashoffset}
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="transparent"
                            />
                          </svg>
                          <div className="absolute text-center">
                            <span className="text-3xl font-extrabold text-slate-800 tracking-tight">{residentialProgress}%</span>
                            <span className="block text-[9px] text-slate-900 font-extrabold uppercase tracking-wider mt-0.5">Progress</span>
                          </div>
                        </div>

                        {/* Progress metric */}
                        <div className="w-full text-center text-xs border-y border-slate-100 py-3 my-1">
                          <span className="text-slate-900 font-extrabold uppercase tracking-wider text-[11px]">Progress: </span>
                          <span className="font-extrabold text-slate-800 text-[13px]">{residentialProgress}%</span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Dharavi Site Progress */}
                  {(() => {
                    const radius = 45;
                    const circumference = 2 * Math.PI * radius;
                    const strokeDashoffset = circumference - (dharaviProgress / 100) * circumference;

                    let statusText = "Pending Start";
                    let statusBadgeColor = "bg-slate-100 text-slate-600 border-slate-200";
                    if (dharaviProgress > 0 && dharaviProgress < 100) {
                      statusText = "In Progress";
                      statusBadgeColor = "bg-amber-50 text-amber-700 border-amber-200";
                    } else if (dharaviProgress === 100) {
                      statusText = "Completed";
                      statusBadgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
                    }

                    return (
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col items-center space-y-4">
                        <div className="w-full flex justify-between items-center">
                          <span className="font-bold text-slate-800 text-sm tracking-wide">
                            <span className="text-sky-600 font-black mr-1.5">Project 3</span>
                            <span>Non-Executive Staff Quarters Residential Dharavi</span>
                          </span>
                        </div>

                        {/* SVG Donut Chart */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-slate-100"
                              strokeWidth="8"
                              stroke="currentColor"
                              fill="transparent"
                            />
                            <circle
                              cx="60"
                              cy="60"
                              r={radius}
                              className="text-amber-500 transition-all duration-500 ease-out"
                              strokeWidth="8"
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeDashoffset}
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="transparent"
                            />
                          </svg>
                          <div className="absolute text-center">
                            <span className="text-3xl font-extrabold text-slate-800 tracking-tight">{dharaviProgress}%</span>
                            <span className="block text-[9px] text-slate-900 font-extrabold uppercase tracking-wider mt-0.5">Progress</span>
                          </div>
                        </div>

                        {/* Progress metric */}
                        <div className="w-full text-center text-xs border-y border-slate-100 py-3 my-1">
                          <span className="text-slate-900 font-extrabold uppercase tracking-wider text-[11px]">Progress: </span>
                          <span className="font-extrabold text-slate-800 text-[13px]">{dharaviProgress}%</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Note Text */}
              <div className="flex items-center space-x-2 text-amber-900 py-1">
                <div className="p-1 text-amber-700 flex-shrink-0">
                  <Info className="h-4 w-4" />
                </div>
                <p className="text-xs md:text-sm font-medium tracking-wide">
                  <span className="font-extrabold text-amber-950">Note :- </span>
                  Dashboard will be updated monthly as per progress review meetings
                </p>
              </div>

              {/* Approval & NOCs Clickable Box (Colored Theme) */}
              <div
                onClick={() => setActiveSection('Approval & NOCs')}
                className="bg-gradient-to-r from-sky-50 via-indigo-50/70 to-blue-50 border border-sky-200 hover:border-sky-400 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between space-x-3 text-sky-950 cursor-pointer group select-none"
                title="Click anywhere to open Approval & NOCs"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-gradient-to-br from-sky-500 to-indigo-600 text-white rounded-xl shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <CheckCircle2 className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-black text-sky-950 text-sm md:text-base tracking-wide group-hover:text-sky-700 transition duration-200">
                    Approval & NOCs
                  </span>
                </div>

                <div className="flex items-center space-x-1.5 text-sky-700 font-black group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0 pl-2">
                  <span className="text-xs uppercase tracking-wider">View Details</span>
                  <ChevronRight className="h-4 w-4 stroke-[3]" />
                </div>
              </div>

            </div>

          ) : activeSection === 'Project Details' ? (
            <div className="space-y-6 w-full max-w-[99%] mx-auto animate-fade-in text-slate-700">
              {/* Header Title Banner with Notification Bell */}
              <div className="sticky top-0 z-40 flex justify-between items-center bg-white/95 backdrop-blur-md border border-slate-200 p-6 rounded-2xl shadow-md space-x-6">
                {/* Left Spacer for Symmetry */}
                <div className="w-11 flex-shrink-0 invisible" aria-hidden="true" />
                {/* Centered Project Name */}
                <div className="flex-1 text-center">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-slate-900 tracking-wider uppercase leading-tight">
                    Project Management Information System
                  </h3>
                  <p className="text-sm md:text-base font-bold text-sky-800 mt-1.5 tracking-wide uppercase">
                    Construction Of Metro Bhawan & Staff Quarters For Mumbai Metro Rail Corporation Limited In Mumbai
                  </p>
                </div>
              </div>

              {/* Building Rendering Hero Banner Carousel (Without project_img_4 and project_img_5) */}
              <div className="flex justify-center">
                <ProjectGalleryCarousel />
              </div>

              {/* Grid 1: Basic & Stakeholders & Financials */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Basic specs */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
                  <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center">
                    <Building className="h-4 w-4 mr-2 text-sky-655 text-sky-600" /> Contract Specifications
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Tender ID:</span>
                      <span className="font-bold text-slate-800 select-all font-mono">2026_MMRCL_269728_1</span>
                    </div>
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Contract Type:</span>
                      <span className="font-semibold text-slate-800">"B-1" (Item Rate)</span>
                    </div>
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Project Cost:</span>
                      <span className="font-bold text-sky-700">₹ 431.65 Cr. (Excl. GST)</span>
                    </div>
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Completion Time:</span>
                      <span className="font-semibold text-slate-800">30 Months (Incl. Monsoon)</span>
                    </div>
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Built-Up Area:</span>
                      <span className="font-semibold text-slate-800">6,15,862.26 Sft</span>
                    </div>
                    <div className="flex justify-between items-center py-0.5">
                      <span className="text-slate-800 font-semibold">Tender Submission:</span>
                      <span className="font-semibold text-slate-800">22-04-2026 16:00</span>
                    </div>
                  </div>
                </div>

                {/* Stakeholders */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
                  <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center">
                    <User className="h-4 w-4 mr-2 text-teal-600" /> Project Stakeholders
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-0.5">
                      <span className="text-slate-800 font-semibold">Client:</span>
                      <span className="font-semibold text-slate-800 text-right">Mumbai Metro Rail Corporation Ltd.</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-slate-800 font-semibold">Architect:</span>
                      <span className="font-semibold text-slate-800 text-right">Shashi Prabhu & Associates</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-slate-800 font-semibold">PMC:</span>
                      <span className="font-semibold text-slate-800 text-right">FP Project Management</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-slate-800 font-semibold">Structural Consultant:</span>
                      <span className="font-semibold text-slate-800 text-right">EPICONS</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-slate-800 font-semibold">MEP Consultant:</span>
                      <span className="font-semibold text-slate-800 text-right">Shashi Prabhu & Associates</span>
                    </div>
                  </div>
                </div>

                {/* Financial and BG */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
                  <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center">
                    <Shield className="h-4 w-4 mr-2 text-indigo-600" /> BG & Price Escalation
                  </h4>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold uppercase tracking-wider block text-xs mb-1">Performance BG Terms</span>
                      <p className="text-slate-600 leading-normal">
                        Submitted within 30 days of LOA. <strong>5% of accepted Contract Price</strong> in form of BG, DD, FDR, ISB. Valid up to 6 months beyond DLP.
                      </p>
                    </div>
                    <div className="border-t border-slate-100 pt-2">
                      <span className="text-slate-500 font-semibold uppercase tracking-wider block text-xs mb-1">Price Escalation (Civil)</span>
                      <p className="text-slate-600 leading-normal">
                        As per Variation Formula from date 30 days before tender receipt:
                      </p>
                      <div className="grid grid-cols-3 gap-1 text-center font-bold mt-1 text-xs">
                        <div className="bg-slate-50 p-1 rounded border border-slate-100 text-slate-700">Labour: 30%</div>
                        <div className="bg-slate-50 p-1 rounded border border-slate-100 text-slate-700">Material: 65%</div>
                        <div className="bg-slate-50 p-1 rounded border border-slate-100 text-slate-700">POL: 5%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Scope of Work Title */}
              <div className="border-b border-slate-200 pt-4 pb-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center">
                  <Layers className="h-4 w-4 mr-2 text-sky-600" /> Detailed Scope of Work & Architectural Layouts
                </h4>
              </div>

              {/* Grid 2: Scope of Work A, B, C */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Metro Bhawan */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-900 text-sm">A). Metro Bhawan</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded">
                      Project 1 Commercial Andheri
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs list-disc pl-4 text-slate-800 leading-relaxed">
                    <li>Total construction area: <strong>2,86,817.54 Sft</strong></li>
                    <li>No of floors: <strong>2B + G + 8</strong> (height 4.2 m each)</li>
                    <li>Building Height: <strong>38.55 m</strong></li>
                    <li>Equipped with a <strong>200 Capacity Auditorium</strong></li>
                    <li>Mechanized stack parking for <strong>182 cars (91x2)</strong></li>
                  </ul>
                </div>

                {/* Executive Staff Quarters */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-900 text-sm">B). Executive Staff Quarters</span>
                    <span className="px-2 py-0.5 bg-teal-50 text-teal-700 text-xs font-bold rounded">
                      Project 2 Residential Andheri
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs list-disc pl-4 text-slate-800 leading-relaxed">
                    <li>
                      Built-up Area:
                      <span className="block pl-2 text-xs font-semibold text-slate-800">
                        Tower-A = 62,711.06 Sft<br />
                        Tower-B = 76,004.60 Sft<br />
                        Tower-C = 1,18,134.90 Sft
                      </span>
                    </li>
                    <li>Floor heights: <strong>Tower A (G+12)</strong>, <strong>Tower B (G+12)</strong>, <strong>Tower C (G+8)</strong></li>
                    <li>Building Height: <strong>Tower A, B, C = 42.60 m</strong></li>
                    <li>Clubhouse <strong>G+2</strong> & Central play court (height = 8 m)</li>
                    <li>Mechanized stack parking for <strong>30 cars (15x2)</strong></li>
                  </ul>
                </div>

                {/* Non-Executive Staff Quarters */}
                <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-900 text-sm">C). Non-Executive Staff Quarters</span>
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-xs font-bold rounded">
                      Project 3 Residential Dharavi
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs list-disc pl-4 text-slate-800 leading-relaxed">
                    <li>Total construction area: <strong>72,194.14 Sft</strong></li>
                    <li>No of floors: <strong>G + 22</strong></li>
                    <li>Building Height: <strong>69.6 m</strong></li>
                    <li>Mechanized puzzle car parking (<strong>25 cars</strong>)</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (activeSection === "Approve / NOC's" || activeSection === "Approved NOC's" || activeSection === "Approval & NOCs") ? (
            <div className="space-y-6 w-full max-w-[99%] mx-auto animate-fade-in text-slate-700">
              {/* Top Banner Header with View Switcher */}
              <div className="sticky top-0 z-40 flex flex-col md:flex-row justify-between items-start md:items-center bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-md gap-4">
                <div className="flex items-center space-x-3">
                  {/* Back Button */}
                  <button
                    type="button"
                    onClick={() => setActiveSection('Dashboard')}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-600 rounded-xl border border-slate-200 hover:border-sky-300 transition duration-200 flex items-center space-x-1.5 font-bold text-xs md:text-sm cursor-pointer group shadow-2xs"
                    title="Back to Dashboard"
                  >
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200 stroke-[2.5]" />
                    <span>Back</span>
                  </button>

                  <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl border border-sky-100 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">
                      Documents required for Environment Clearances (Approval & NOCs)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">
                      Track status, responsibility, expected dates, and scrutiny remarks for NOCs
                    </p>
                  </div>
                </div>

                {/* View Switcher */}
                <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
                  <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setNocViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer ${nocViewMode === 'split'
                        ? 'bg-white text-sky-700 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      <List className="h-3.5 w-3.5" />
                      <span>Interactive List & Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setNocViewMode('table')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer ${nocViewMode === 'table'
                        ? 'bg-white text-sky-700 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      <Grid className="h-3.5 w-3.5" />
                      <span>Full Matrix Table</span>
                    </button>
                  </div>
                </div>
              </div>

              {nocViewMode === 'split' ? (
                /* Interactive Split View: Left List of Documents, Right 4 Sections Details */
                <div className="flex flex-col lg:flex-row gap-6 min-h-[600px]">
                  {/* Left Column: List of Documents */}
                  <div className="w-full lg:w-96 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-shrink-0">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/70 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-2">
                          <span>List of Documents</span>
                          <span className="bg-sky-100 text-sky-700 text-[11px] px-2 py-0.5 rounded-full font-bold">
                            {approvedNocsData.length}
                          </span>
                        </span>
                      </div>
                      <div className="relative">
                        <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type="text"
                          placeholder="Search document..."
                          value={nocSearchQuery}
                          onChange={(e) => setNocSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
                        />
                      </div>
                    </div>

                    {/* Vertical Document List with Dropdown for Item 2 */}
                    <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[680px]">
                      {(() => {
                        const query = nocSearchQuery.trim().toLowerCase();
                        const isSearching = Boolean(query);

                        const matchesQuery = (doc) => {
                          if (!query) return true;
                          return (
                            doc.title.toLowerCase().includes(query) ||
                            doc.shortName.toLowerCase().includes(query) ||
                            doc.responsibility.toLowerCase().includes(query)
                          );
                        };

                        // Group NOC items (group === '2. NOCs') vs non-NOC items
                        const nocGroupItems = approvedNocsData.filter(d => d.group === '2. NOCs');
                        const nocSubMatches = nocGroupItems.filter(matchesQuery);
                        const isAnyNocSelected = nocGroupItems.some(d => d.id === selectedNocId);

                        const doc1 = approvedNocsData.find(d => d.id === '1');
                        const otherDocs = approvedNocsData.filter(d => d.id !== '1' && d.group !== '2. NOCs');

                        const renderSingleDocButton = (doc, isSubItem = false) => {
                          const isSelected = selectedNocId === doc.id;
                          let statusBadgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
                          if (doc.statusType === 'Completed' || doc.statusType === 'Received') {
                            statusBadgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                          } else if (doc.statusType === 'Submitted') {
                            statusBadgeClass = 'bg-sky-50 text-sky-700 border-sky-200';
                          } else if (doc.statusType === 'Pending') {
                            statusBadgeClass = 'bg-amber-50 text-amber-700 border-amber-200';
                          }

                          let titleText = doc.title;
                          if (isSubItem) {
                            titleText = doc.title.replace(/^2\.\s*/, '');
                          }

                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setSelectedNocId(doc.id)}
                              className={`w-full text-left transition flex items-start justify-between group cursor-pointer ${isSubItem ? 'pl-8 pr-3.5 py-2.5 bg-slate-50/70 hover:bg-sky-50/60' : 'p-3.5 hover:bg-slate-50'
                                } ${isSelected
                                  ? 'bg-sky-50/90 border-l-4 border-sky-600 font-bold'
                                  : 'border-l-4 border-transparent'
                                }`}
                            >
                              <div className="space-y-0.5 min-w-0 pr-2">
                                <div className="flex items-center space-x-1.5">
                                  <span className={`text-xs font-bold truncate ${doc.isGreenHighlighted ? 'text-emerald-900 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/80 shadow-2xs' : isSelected ? 'text-sky-950' : 'text-slate-800'}`}>
                                    {titleText}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2 text-[11px]">
                                  <span className="font-semibold text-slate-500">Resp: <strong className="text-slate-700">{doc.responsibility}</strong></span>
                                </div>
                              </div>
                              <div className="flex flex-col items-end flex-shrink-0 space-y-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadgeClass}`}>
                                  {doc.statusType}
                                </span>
                              </div>
                            </button>
                          );
                        };

                        return (
                          <>
                            {/* Render Item 1 */}
                            {doc1 && matchesQuery(doc1) && renderSingleDocButton(doc1)}

                            {/* Render 2. NOCs Dropdown Section */}
                            {(nocSubMatches.length > 0 || !isSearching) && (
                              <div className="border-y border-slate-100">
                                {/* Dropdown Parent Header */}
                                <button
                                  type="button"
                                  onClick={() => setIsNocDropdownOpen(!isNocDropdownOpen)}
                                  className={`w-full text-left p-3.5 transition flex items-center justify-between group cursor-pointer ${isAnyNocSelected
                                    ? 'bg-sky-50/50 border-l-4 border-sky-500 font-bold'
                                    : 'hover:bg-slate-50 border-l-4 border-transparent'
                                    }`}
                                >
                                  <div className="flex items-center space-x-2.5 min-w-0">
                                    <div className={`p-1 rounded-lg transition-transform duration-200 ${isNocDropdownOpen || isSearching ? 'rotate-180 bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-500'
                                      }`}>
                                      <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                                    </div>
                                    <span className="text-xs font-extrabold text-slate-900 tracking-wide">
                                      2. NOCs
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-1.5">
                                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                                      6 NOCs
                                    </span>
                                  </div>
                                </button>

                                {/* Dropdown Children Items (a to f) */}
                                {(isNocDropdownOpen || isSearching) && (
                                  <div className="divide-y divide-slate-100 bg-slate-50/40 border-t border-slate-100">
                                    {nocSubMatches.map(subDoc => renderSingleDocButton(subDoc, true))}
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Render Items 3 to 13 */}
                            {otherDocs.filter(matchesQuery).map(doc => renderSingleDocButton(doc))}
                          </>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Right Column: 4 Sections Display (Status, Responsibility, Expected Date, Remark) */}
                  <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col space-y-6">
                    {(() => {
                      const activeDoc = approvedNocsData.find(d => d.id === selectedNocId) || approvedNocsData[0];
                      if (!activeDoc) return null;

                      let statusBadgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
                      if (activeDoc.statusType === 'Completed' || activeDoc.statusType === 'Received') {
                        statusBadgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                      } else if (activeDoc.statusType === 'Submitted') {
                        statusBadgeClass = 'bg-sky-100 text-sky-800 border-sky-300';
                      } else if (activeDoc.statusType === 'Pending') {
                        statusBadgeClass = 'bg-amber-100 text-amber-800 border-amber-300';
                      }

                      return (
                        <div className="space-y-6 animate-fade-in">
                          {/* Selected Document Header */}
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-slate-100 gap-3">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-extrabold rounded-md uppercase tracking-wider">
                                  {activeDoc.category}
                                </span>
                                {activeDoc.group && (
                                  <span className="px-2.5 py-0.5 bg-sky-50 text-sky-700 text-[11px] font-extrabold rounded-md uppercase tracking-wider">
                                    {activeDoc.group}
                                  </span>
                                )}
                              </div>
                              <h2 className="text-lg font-extrabold text-slate-900 mt-2 tracking-tight">
                                {activeDoc.title}
                              </h2>
                            </div>
                            <span className={`text-xs font-bold px-3 py-1 rounded-full border shadow-sm ${statusBadgeClass}`}>
                              {activeDoc.statusType}
                            </span>
                          </div>

                          {/* 4 Required Sections Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* 1. Status Section */}
                            <div className="bg-slate-50/70 border border-slate-200 p-5 rounded-2xl space-y-2">
                              <div className="flex items-center space-x-2 text-sky-700 border-b border-slate-200/80 pb-2">
                                <RefreshCw className="h-4 w-4 text-sky-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Status</h4>
                              </div>
                              <p className="text-xs font-semibold text-slate-800 leading-relaxed whitespace-pre-line pt-1">
                                {activeDoc.status && activeDoc.status !== '-' ? renderHighlightedText(activeDoc.status) : '-'}
                              </p>
                            </div>

                            {/* 2. Responsibility Section */}
                            <div className="bg-slate-50/70 border border-slate-200 p-5 rounded-2xl space-y-2">
                              <div className="flex items-center space-x-2 text-indigo-700 border-b border-slate-200/80 pb-2">
                                <Building className="h-4 w-4 text-indigo-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Responsibility</h4>
                              </div>
                              <div className="pt-2 flex items-center space-x-2">
                                {activeDoc.responsibility && activeDoc.responsibility !== '-' ? (
                                  <span className="px-3 py-1 bg-indigo-100 text-indigo-900 font-extrabold text-sm rounded-xl border border-indigo-200 shadow-sm">
                                    {activeDoc.responsibility}
                                  </span>
                                ) : (
                                  <span className="text-xs font-bold text-slate-700">-</span>
                                )}
                              </div>
                            </div>

                            {/* 3. Expected Date Section */}
                            <div className="bg-slate-50/70 border border-slate-200 p-5 rounded-2xl space-y-2">
                              <div className="flex items-center space-x-2 text-emerald-700 border-b border-slate-200/80 pb-2">
                                <Calendar className="h-4 w-4 text-emerald-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Expected Date</h4>
                              </div>
                              <div className="pt-1 space-y-2">
                                <div className="text-xs font-bold text-slate-900">
                                  {activeDoc.expectedDate || '-'}
                                </div>
                                {activeDoc.dateHistory && activeDoc.dateHistory.length > 0 && (
                                  <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Date Revision Timeline:</span>
                                    <div className="flex flex-wrap gap-1.5 items-center text-xs">
                                      {activeDoc.dateHistory.map((d, idx) => {
                                        const isObject = typeof d === 'object' && d !== null;
                                        const text = isObject ? d.text : d;
                                        const isHeader = isObject && d.isHeader;
                                        const isStrike = isObject ? d.strike : idx !== activeDoc.dateHistory.length - 1;
                                        const isCurrent = !isHeader && !isStrike;

                                        if (isHeader) {
                                          return (
                                            <div key={idx} className="w-full font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-[11px] mt-1.5 first:mt-0">
                                              {text}
                                            </div>
                                          );
                                        }

                                        const nextItem = activeDoc.dateHistory[idx + 1];
                                        const nextIsHeader = typeof nextItem === 'object' && nextItem?.isHeader;
                                        const showArrow = idx < activeDoc.dateHistory.length - 1 && !nextIsHeader;

                                        return (
                                          <React.Fragment key={idx}>
                                            <span className={isCurrent ? 'font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200' : isStrike ? 'line-through text-slate-400 font-medium' : 'text-slate-700 font-semibold'}>
                                              {text}
                                            </span>
                                            {showArrow && <ArrowRight className="h-3 w-3 text-slate-300 flex-shrink-0" />}
                                          </React.Fragment>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* 4. Remark Section */}
                            <div className="bg-slate-50/70 border border-slate-200 p-5 rounded-2xl space-y-2 md:col-span-2">
                              <div className="flex items-center space-x-2 text-amber-700 border-b border-slate-200/80 pb-2">
                                <MessageSquare className="h-4 w-4 text-amber-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Remark</h4>
                              </div>
                              <div className="pt-2 space-y-2">
                                {activeDoc.remark && activeDoc.remark.length > 0 && !(activeDoc.remark.length === 1 && activeDoc.remark[0] === '-') ? (
                                  activeDoc.remark.map((rmk, idx) => (
                                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-800 font-medium leading-relaxed bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                                      <span className="text-amber-500 font-bold mt-0.5">•</span>
                                      <span className="flex-1 whitespace-pre-line">{renderHighlightedText(rmk)}</span>
                                    </div>
                                  ))
                                ) : (
                                  <p className="text-xs font-bold text-slate-700 pt-1">-</p>
                                )}
                              </div>
                            </div>

                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ) : (
                /* Full Matrix Table View */
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm animate-fade-in">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 border-r border-slate-200 w-1/4">List of Documents</th>
                        <th scope="col" className="px-4 py-3.5 border-r border-slate-200 w-1/4">Status</th>
                        <th scope="col" className="px-4 py-3.5 border-r border-slate-200 w-28">Responsibility</th>
                        <th scope="col" className="px-4 py-3.5 border-r border-slate-200 w-36">Expected Date</th>
                        <th scope="col" className="px-4 py-3.5">Remark</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {approvedNocsData.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50/80 transition">
                          <td className="px-4 py-3.5 font-bold text-slate-900 border-r border-slate-200 align-top">
                            <span className={doc.isGreenHighlighted ? 'bg-emerald-100 text-emerald-950 px-2 py-0.5 rounded-md font-bold border border-emerald-300/80 inline-block shadow-2xs' : 'text-slate-900'}>
                              {doc.title}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-slate-800 border-r border-slate-200 align-top whitespace-pre-line">
                            {renderHighlightedText(doc.status)}
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 align-top">
                            <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-extrabold text-[11px] rounded-lg border border-indigo-100 inline-block">
                              {doc.responsibility}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 align-top">
                            <div className="space-y-1">
                              {doc.dateHistory && doc.dateHistory.length > 0 ? (
                                doc.dateHistory.map((d, idx) => {
                                  const isObject = typeof d === 'object' && d !== null;
                                  const text = isObject ? d.text : d;
                                  const isHeader = isObject && d.isHeader;
                                  const isStrike = isObject ? d.strike : idx !== doc.dateHistory.length - 1;

                                  if (isHeader) {
                                    return (
                                      <div key={idx} className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider pt-1.5 first:pt-0">
                                        {text}
                                      </div>
                                    );
                                  }
                                  return (
                                    <div key={idx} className={isStrike ? 'line-through text-slate-400 font-normal' : 'font-extrabold text-slate-900'}>
                                      {text}
                                    </div>
                                  );
                                })
                              ) : (
                                <span className="font-semibold text-slate-700">{doc.expectedDate}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-800 align-top space-y-1.5">
                            {doc.remark.map((rmk, idx) => (
                              <div key={idx} className="text-xs leading-relaxed whitespace-pre-line">
                                {renderHighlightedText(rmk)}
                              </div>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : generalDocSections.includes(activeSection) ? (
            <div className="space-y-6 w-full max-w-[99%] mx-auto animate-fade-in text-slate-700 relative">
              <div className="sticky top-0 z-40 flex flex-col md:flex-row justify-between items-start md:items-center bg-white/95 backdrop-blur-md p-5 rounded-xl border border-slate-200 shadow-md gap-4">
                <div className="flex items-center space-x-3">
                  {folderPath.length > 0 ? (
                    <button
                      onClick={() => setFolderPath(prev => prev.slice(0, -1))}
                      className="p-2 bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200 rounded-xl transition shadow-sm flex items-center justify-center cursor-pointer group"
                      title="Go Back to Previous Folder"
                    >
                      <ChevronLeft className="h-6 w-6 stroke-[3] text-orange-600 group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                  ) : activeSection === 'Non-Conformance Report (NCR)' ? (
                    <div className="p-2.5 bg-yellow-50 text-yellow-600 rounded-xl border border-yellow-200 flex items-center justify-center shadow-2xs">
                      <FileWarning className="h-6 w-6" />
                    </div>
                  ) : null}
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">
                        {activeSection === 'Non-Conformance Report (NCR)' ? 'Non-Conformance Report (NCR)' : `${activeSection} Ledger`}
                      </h3>
                      {activeProjectStructure && !['Tender Documents', 'Contractual Documents', 'RFI Register', 'RA Bill Tax Invoice'].includes(activeSection) && (() => {
                        const currentStructObj = projectStructuresList.find(s => s.name === activeProjectStructure);
                        const BadgeIcon = currentStructObj?.icon || Building;
                        const badgeClass = currentStructObj?.activeClass || 'bg-sky-100 text-sky-800 border-sky-200';
                        const iconColor = currentStructObj?.iconActiveColor || 'text-sky-600';
                        return (
                          <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border flex items-center space-x-1.5 shadow-2xs ${badgeClass}`}>
                            <BadgeIcon className={`h-3.5 w-3.5 inline ${iconColor}`} />
                            <span>{activeProjectStructure}</span>
                          </span>
                        );
                      })()}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {activeSection === 'Non-Conformance Report (NCR)'
                        ? `Non-Conformance Reports for ${activeProjectStructure || 'Selected Project'}`
                        : `Browse and manage packages, files, and documents for ${activeSection}${!['Tender Documents', 'Contractual Documents', 'RFI Register', 'RA Bill Tax Invoice'].includes(activeSection) && activeProjectStructure ? ` (${activeProjectStructure})` : ''}`
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 w-full md:w-auto">
                  {['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection) ? null : (
                    <>
                      {/* Search Box for PDFs / Documents */}
                      <div className="relative flex-1 md:w-64">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-4 w-4 text-slate-400" />
                        </span>
                        <input
                          type="text"
                          placeholder={selectedTenderFolder ? `Search in "${selectedTenderFolder}"...` : `Search files in Root...`}
                          value={generalDocSearch}
                          onChange={(e) => setGeneralDocSearch(e.target.value)}
                          className="pl-9 pr-8 py-2 block w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs focus:bg-white transition"
                        />
                        {generalDocSearch && (
                          <button
                            type="button"
                            onClick={() => setGeneralDocSearch('')}
                            className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-700 font-bold text-xs cursor-pointer"
                            title="Clear Search"
                          >
                            ✕
                          </button>
                        )}
                      </div>

                      {/* Reset Button */}
                      {generalDocSearch && (
                        <button
                          type="button"
                          onClick={() => {
                            setGeneralDocSearch('');
                          }}
                          className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer shadow-2xs"
                          title="Reset search"
                        >
                          Reset
                        </button>
                      )}
                    </>
                  )}

                  {activeSection === 'RFI' ? (
                    <button
                      onClick={handleOpenRfiModal}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs flex items-center transition shadow-sm whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="mr-1.5 h-4 w-4" /> Add
                    </button>
                  ) : activeSection === 'Tender Documents' ? null : (
                    <>
                      <button
                        onClick={() => {
                          setTargetParentFolderForCreate(null);
                          setTargetCategoryForCreateFolder('ROOT');
                          setTenderFolderNameInput('');
                          setShowTenderFolderModal(true);
                        }}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs flex items-center transition shadow-sm whitespace-nowrap cursor-pointer"
                      >
                        <Folder className="mr-1.5 h-4 w-4 fill-current text-white" /> Create Folder
                      </button>
                      <button
                        onClick={() => setShowTenderUploadModal(true)}
                        className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg text-xs flex items-center transition shadow-sm whitespace-nowrap cursor-pointer"
                      >
                        <UploadCloud className="mr-1.5 h-4 w-4" /> Upload File
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Project Approval Workflow Flowchart Box (Specific to Site Monitoring & Control, Project Monitoring & Control, Project Drawings, Quality Management, EHS, MEP & IT, NCR, RFI) */}
              {['Site Monitoring & Control', 'Project Monitoring & Control', 'Project Drawings', 'Quality Management', 'Environment, Health, and Safety (EHS)', 'MEP', 'MEP & IT', 'Non-Conformance Report (NCR)', 'RFI'].includes(activeSection) && (
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl px-4 py-2.5 shadow-2xs mb-3 animate-fade-in select-none">
                  {activeSection !== 'Non-Conformance Report (NCR)' && (
                    <div className="flex items-center justify-between border-b border-slate-200/60 pb-1.5 mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="p-1 rounded-md border flex items-center justify-center shadow-2xs bg-sky-50 text-sky-600 border-sky-100">
                          <FolderKanban className="h-4 w-4" />
                        </div>
                        <h4 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider">
                          APPROVAL & ESCALATION WORKFLOW & APPROVAL MATRIX
                        </h4>
                      </div>
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full border shadow-2xs bg-sky-50 text-sky-700 border-sky-200">
                        PMIS Approval Chain
                      </span>
                    </div>
                  )}

                  {/* Flowchart Diagram Layout */}
                  <div className="overflow-x-auto py-1 px-1">
                    <div className="flex items-center justify-center space-x-3 md:space-x-5 py-2">

                      {/* Step 1 for NCR: PMC (Raise NC) */}
                      {activeSection === 'Non-Conformance Report (NCR)' && (
                        <>
                          <div className="flex flex-col items-center">
                            <div className="py-2.5 rounded-xl shadow-2xs transition duration-200 text-center border-2 min-w-[220px] px-6 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-300 hover:border-sky-500">
                              <div className="text-sm md:text-base font-black tracking-wide text-sky-950">
                                PMC
                              </div>
                              <div className="text-xs font-bold mt-0.5 whitespace-nowrap text-sky-700">
                                Raise NC
                              </div>
                            </div>
                          </div>

                          {/* Arrow between PMC & NECPL */}
                          <div className="flex items-center space-x-1 text-sky-500">
                            <div className="w-8 md:w-12 h-0.5 bg-sky-400"></div>
                            <ChevronRight className="h-4 w-4 -ml-1.5 stroke-[3] text-sky-500" />
                          </div>
                        </>
                      )}

                      {/* Node 1: NECPL (Contractor) */}
                      <div className="flex flex-col items-center">
                        <div className={`py-2.5 rounded-xl shadow-2xs transition duration-200 text-center border-2 ${activeSection === 'Non-Conformance Report (NCR)' ? 'min-w-[260px] px-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300 hover:border-amber-500' : 'w-48 px-4 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-300 hover:border-sky-500'}`}>
                          <div className={`text-sm md:text-base font-black tracking-wide ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-amber-950' : 'text-sky-950'}`}>
                            NECPL
                          </div>
                          <div className={`text-xs font-bold mt-0.5 whitespace-nowrap ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-amber-700' : 'text-sky-700'}`}>
                            {activeSection === 'Non-Conformance Report (NCR)' ? 'Rectify Work & Request Removal' : '(Contractor)'}
                          </div>
                        </div>
                      </div>

                      {/* Arrow between NECPL & PMC */}
                      <div className={`flex items-center space-x-1 ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-amber-500' : 'text-sky-500'}`}>
                        <div className={`w-8 md:w-12 h-0.5 ${activeSection === 'Non-Conformance Report (NCR)' ? 'bg-amber-400' : 'bg-sky-400'}`}></div>
                        <ChevronRight className={`h-4 w-4 -ml-1.5 stroke-[3] ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-amber-500' : 'text-sky-500'}`} />
                      </div>

                      {/* Node 2: PMC (Engineer) */}
                      <div className="flex flex-col items-center">
                        <div className={`py-2.5 rounded-xl shadow-2xs transition duration-200 text-center border-2 ${activeSection === 'Non-Conformance Report (NCR)' ? 'min-w-[260px] px-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300 hover:border-emerald-500' : 'w-48 px-4 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-300 hover:border-sky-500'}`}>
                          <div className={`text-sm md:text-base font-black tracking-wide ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-emerald-950' : 'text-sky-950'}`}>
                            PMC
                          </div>
                          <div className={`text-xs font-bold mt-0.5 whitespace-nowrap ${activeSection === 'Non-Conformance Report (NCR)' ? 'text-emerald-700' : 'text-sky-700'}`}>
                            {activeSection === 'Non-Conformance Report (NCR)' ? 'Approve Compliance (NC Removed)' : '(Engineer)'}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {tenderLoading ? (
                <div className="flex justify-center items-center py-20 text-sky-600">
                  <RefreshCw className="h-8 w-8 animate-spin" />
                  <span className="ml-3 font-semibold text-sm">Loading folder contents...</span>
                </div>
              ) : (
                <>
                  {['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection) && (
                    <div className="bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-3 animate-fade-in">
                      {/* Search Field for File Name, Subject, Serial Number, or Uploaded By */}
                      <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Search className="h-4 w-4" />
                        </span>
                        <input
                          type="text"
                          placeholder="Search by file name, subject, serial number, or uploaded by..."
                          value={generalDocSearch}
                          onChange={(e) => setGeneralDocSearch(e.target.value)}
                          className="pl-9 pr-8 py-2 block w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs focus:bg-white transition"
                        />
                        {generalDocSearch && (
                          <button
                            type="button"
                            onClick={() => setGeneralDocSearch('')}
                            className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-700 font-bold text-xs cursor-pointer"
                            title="Clear Search"
                          >
                            ✕
                          </button>
                        )}
                      </div>

                      {/* Date Filter & Reset Controls */}
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        {activeSection === 'Project Communication & Letters' && (
                          <div className="relative flex items-center space-x-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-sky-500 focus-within:bg-white transition">
                            <Calendar className="h-4 w-4 text-slate-400 flex-shrink-0" />
                            <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">Date:</span>
                            <input
                              type="date"
                              value={generalDocDateSearch}
                              onChange={(e) => setGeneralDocDateSearch(e.target.value)}
                              className="bg-transparent border-none text-slate-800 text-xs focus:outline-none cursor-pointer"
                              title="Filter by Upload Date"
                            />
                            {generalDocDateSearch && (
                              <button
                                type="button"
                                onClick={() => setGeneralDocDateSearch('')}
                                className="text-slate-400 hover:text-slate-700 font-bold text-xs ml-1 cursor-pointer"
                                title="Clear Date Filter"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        )}

                        {(generalDocSearch || (activeSection === 'Project Communication & Letters' && generalDocDateSearch)) && (
                          <button
                            type="button"
                            onClick={() => {
                              setGeneralDocSearch('');
                              setGeneralDocDateSearch('');
                            }}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer shadow-2xs"
                            title="Reset all filters"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {activeSection === 'RFI Register' && (
                    <div className="bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-3 mb-3 animate-fade-in min-h-[52px]">
                      <div className="flex items-center space-x-2.5 min-w-0 flex-shrink-0">
                        <span className="px-2.5 py-1 bg-orange-100 text-orange-950 text-xs font-black rounded-lg border border-orange-200 flex items-center shadow-2xs flex-shrink-0">
                          <Layers className="h-3.5 w-3.5 mr-1 text-orange-600" /> Structure Filter
                        </span>
                        <span
                          className="text-xs font-extrabold text-slate-700 truncate max-w-[220px] sm:max-w-[280px] lg:max-w-[380px] xl:max-w-[500px] 2xl:max-w-none transition-all duration-150"
                          title={rfiStructureFilter === 'All' ? 'Centralized Master RFI Register' : rfiStructureFilter}
                        >
                          {rfiStructureFilter === 'All' ? 'Centralized Master RFI Register' : rfiStructureFilter}
                        </span>
                      </div>
                      <div className="flex items-center justify-end gap-1.5 flex-nowrap overflow-x-auto ml-auto flex-shrink-0">
                        {[
                          { label: 'All (Centralized)', fullName: 'All (Centralized Register)', value: 'All' },
                          { label: 'Overall Project', fullName: 'Overall Project', value: 'Overall Project' },
                          { label: 'Project 1 (Metro Bhawan)', fullName: 'Project 1 Metro Bhawan Commercial Andheri', value: 'Project 1 Metro Bhawan Commercial Andheri' },
                          { label: 'Project 2 (Exec. Staff)', fullName: 'Project 2 Executive Staff Quarters Residential Andheri', value: 'Project 2 Executive Staff Quarters Residential Andheri' },
                          { label: 'Project 3 (Non-Exec. Staff)', fullName: 'Project 3 Non-Executive Staff Quarters Residential Dharavi', value: 'Project 3 Non-Executive Staff Quarters Residential Dharavi' }
                        ].map((tab) => {
                          const isSelected = rfiStructureFilter === tab.value;
                          return (
                            <button
                              key={tab.value}
                              type="button"
                              onClick={() => setRfiStructureFilter(tab.value)}
                              title={tab.fullName}
                              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all duration-150 cursor-pointer shadow-2xs whitespace-nowrap flex-shrink-0 ${isSelected
                                ? 'bg-orange-500 text-white shadow-xs'
                                : 'bg-slate-50 text-slate-700 hover:bg-orange-50 hover:text-orange-900 border border-slate-200'
                                }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Folders Grid and Files Table at current path level */}
                  {(() => {
                    const q = generalDocSearch.trim().toLowerCase();
                    const qDate = generalDocDateSearch.trim();
                    const isSearching = Boolean(q || qDate);

                    let currentFolders = tenderFolders.filter(f => {
                      if (isStructureScoped && !matchesFolderStructure(f, activeProjectStructure)) return false;
                      const pid = f.parentFolder ? (typeof f.parentFolder === 'object' ? (f.parentFolder._id || f.parentFolder.id) : f.parentFolder) : null;
                      if (!selectedTenderFolderId) return !pid;
                      return pid && pid.toString() === selectedTenderFolderId.toString();
                    });

                    const secKey = getApiSectionName(activeSection);
                    const defaultCategoryMap = {
                      mep: ['operation and maintenance manuals', 'e & m submissions'],
                      monitor: [
                        'initial program and works program',
                        'monthly program update',
                        'three month rolling program',
                        'three week rolling program',
                        'monthly progress report',
                        'method statements',
                        'interface management plan',
                        'monitoring, protection'
                      ],
                      drawing: ['works drawings', 'as built drawings', 'construction reference drawings'],
                      quality: ['quality plan', 'quality control register', 'reports of quarterly quality audits', 'materials submissions', 'materials and workmanship test'],
                      ehs: ['safety plan', 'environment plan'],
                      registrations: ['minutes of meeting', 'letter correspondence', 'all other submittals'],
                      ncr: ['ncr reports', 'corrective actions', 'closure & verification']
                    };
                    const cleanDefaults = defaultCategoryMap[secKey] || [];

                    currentFolders.sort((a, b) => {
                      const nameA = (a.name || '').trim().toLowerCase();
                      const unnumberedA = nameA.replace(/^\d+\.\s*/, '');

                      const nameB = (b.name || '').trim().toLowerCase();
                      const unnumberedB = nameB.replace(/^\d+\.\s*/, '');

                      let indexA = cleanDefaults.findIndex(d => nameA.includes(d) || unnumberedA.includes(d) || d.includes(unnumberedA));
                      let indexB = cleanDefaults.findIndex(d => nameB.includes(d) || unnumberedB.includes(d) || d.includes(unnumberedB));

                      const rankA = indexA !== -1 ? indexA + 1 : 1000;
                      const rankB = indexB !== -1 ? indexB + 1 : 1000;

                      if (rankA !== rankB) return rankA - rankB;

                      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : (a._id ? parseInt(a._id.toString().substring(0, 8), 16) : 0);
                      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : (b._id ? parseInt(b._id.toString().substring(0, 8), 16) : 0);
                      if (timeA !== timeB) return timeA - timeB;

                      return nameA.localeCompare(nameB);
                    });
                    const targetFolderRef = selectedTenderFolderId || 'Root';
                    let currentFiles = tenderDocs;

                    if (activeSection === 'Contractual Documents') {
                      if (selectedTenderFolderId || selectedTenderFolder) {
                        currentFiles = tenderDocs.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === selectedTenderFolder || (targetFolderRef && docFolder && docFolder.toString() === targetFolderRef.toString());
                        });
                      } else {
                        currentFiles = tenderDocs.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return !docFolder || docFolder === 'Root';
                        });
                      }
                    } else if (activeSection === 'RFI') {
                      if (activeProjectStructure) {
                        currentFiles = tenderDocs.filter(d => matchesStructure(d, activeProjectStructure));
                      } else {
                        currentFiles = tenderDocs;
                      }
                      if (selectedTenderFolderId || selectedTenderFolder) {
                        currentFiles = currentFiles.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === selectedTenderFolder || (targetFolderRef && docFolder && docFolder.toString() === targetFolderRef.toString());
                        });
                      }
                    } else if (activeSection === 'RFI Register') {
                      if (rfiStructureFilter !== 'All') {
                        currentFiles = tenderDocs.filter(d => matchesStructure(d, rfiStructureFilter));
                      } else {
                        currentFiles = tenderDocs;
                      }
                      if (selectedTenderFolderId || selectedTenderFolder) {
                        currentFiles = currentFiles.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === selectedTenderFolder || (targetFolderRef && docFolder && docFolder.toString() === targetFolderRef.toString());
                        });
                      }
                    } else if (isStructureScoped) {
                      currentFiles = tenderDocs.filter(d => matchesStructure(d, activeProjectStructure));
                      if (selectedTenderFolderId || selectedTenderFolder) {
                        currentFiles = currentFiles.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === selectedTenderFolder || (targetFolderRef && docFolder && docFolder.toString() === targetFolderRef.toString());
                        });
                      } else {
                        currentFiles = currentFiles.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === 'Root' || !docFolder || (selectedTenderFolder && docFolder === selectedTenderFolder);
                        });
                      }
                    } else {
                      if (selectedTenderFolderId || selectedTenderFolder) {
                        currentFiles = tenderDocs.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === targetFolderRef || docFolder === selectedTenderFolder || (targetFolderRef && docFolder && docFolder.toString() === targetFolderRef.toString());
                        });
                      } else {
                        currentFiles = tenderDocs.filter(d => {
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return !docFolder || docFolder === 'Root';
                        });
                      }
                    }

                    if (activeSection === 'Contractual Documents') {
                      const seenNames = new Set();
                      const uniqueFiles = [];
                      for (const doc of currentFiles) {
                        const key = (doc.name || doc.originalName || '').trim().toLowerCase();
                        if (key && !seenNames.has(key)) {
                          seenNames.add(key);
                          uniqueFiles.push(doc);
                        } else if (!key) {
                          uniqueFiles.push(doc);
                        }
                      }
                      currentFiles = uniqueFiles;
                    }
                    const isDragAndDropAllowed = !['Dashboard', 'Project Details', 'Tender Documents', 'Contractual Documents'].includes(activeSection);
                    const isFullRights = Boolean(currentUser && (
                      currentUser.role === 'Site Engineer' ||
                      currentUser.role === 'Admin' ||
                      currentUser.isAdmin ||
                      (currentUser.userId && currentUser.userId.toUpperCase() === 'NECPL') ||
                      (currentUser.email && currentUser.email.toLowerCase().includes('necpl')) ||
                      (currentUser.name && currentUser.name.toUpperCase().includes('NECPL')) ||
                      (currentUser.email && currentUser.email.toLowerCase().includes('coordination.mmrcl')) ||
                      (currentUser.userId && currentUser.userId.toLowerCase().includes('coordination.mmrcl')) ||
                      (currentUser.name && currentUser.name.toLowerCase().includes('coordination.mmrcl'))
                    ));
                    const isDeleteAllowed = Boolean(currentUser && (
                      (currentUser.email && (
                        currentUser.email.toLowerCase().trim() === 'sumit.verma@nyatigroup.com' ||
                        currentUser.email.toLowerCase().includes('sumit.verma@nyatigroup.com')
                      )) ||
                      (currentUser.userId && (
                        currentUser.userId.toLowerCase().trim() === 'sumit.verma@nyatigroup.com' ||
                        currentUser.userId.toLowerCase().trim() === 'sumit.verma'
                      )) ||
                      (currentUser.username && (
                        currentUser.username.toLowerCase().trim() === 'sumit.verma@nyatigroup.com' ||
                        currentUser.username.toLowerCase().trim() === 'sumit.verma'
                      ))
                    ));

                    const checkDocMatchesPdrFilter = (doc, assignedSerial) => {
                      const rawSearch = generalDocSearch.trim();
                      const qSubject = rawSearch.toLowerCase();
                      const qDate = generalDocDateSearch.trim();

                      if (qSubject) {
                        const cleanSearchNum = rawSearch.replace(/^(sr\.?|s\.?no\.?|sl\.?|sl\.?no\.?|no\.?|#)\s*/i, '').trim().toLowerCase();
                        const docSerialStr = (assignedSerial || doc.serialNumber || doc.srNo || doc.serialNo || '').toString().toLowerCase();
                        const docSerialNum = parseInt(docSerialStr, 10);
                        const parsedSearchNum = parseInt(cleanSearchNum, 10);

                        const matchSerial = (
                          docSerialStr === cleanSearchNum ||
                          docSerialStr === qSubject ||
                          (!isNaN(parsedSearchNum) && !isNaN(docSerialNum) && parsedSearchNum === docSerialNum) ||
                          (doc.documentNumber && doc.documentNumber.toString().toLowerCase().includes(qSubject)) ||
                          (doc.docNumber && doc.docNumber.toString().toLowerCase().includes(qSubject)) ||
                          (doc.refNo && doc.refNo.toString().toLowerCase().includes(qSubject)) ||
                          (doc.letterNo && doc.letterNo.toString().toLowerCase().includes(qSubject))
                        );

                        const matchName = (
                          (doc.name && doc.name.toLowerCase().includes(qSubject)) ||
                          (doc.originalName && doc.originalName.toLowerCase().includes(qSubject)) ||
                          (doc.subject && doc.subject.toLowerCase().includes(qSubject)) ||
                          (doc.description && doc.description.toLowerCase().includes(qSubject))
                        );

                        // Uploaded By matching (e.g. "coordination.mmrcl" or user's name/email)
                        const uploaderStrings = [];
                        const docUploader = formatUploaderName(doc);
                        if (docUploader) uploaderStrings.push(docUploader.toLowerCase());
                        if (doc.uploadedByName) uploaderStrings.push(doc.uploadedByName.toString().toLowerCase());
                        if (doc.uploader) uploaderStrings.push(doc.uploader.toString().toLowerCase());
                        if (doc.uploadedBy) {
                          if (typeof doc.uploadedBy === 'object') {
                            if (doc.uploadedBy.name) uploaderStrings.push(doc.uploadedBy.name.toString().toLowerCase());
                            if (doc.uploadedBy.email) uploaderStrings.push(doc.uploadedBy.email.toString().toLowerCase());
                            if (doc.uploadedBy.userId) uploaderStrings.push(doc.uploadedBy.userId.toString().toLowerCase());
                            if (doc.uploadedBy.username) uploaderStrings.push(doc.uploadedBy.username.toString().toLowerCase());
                          } else {
                            uploaderStrings.push(doc.uploadedBy.toString().toLowerCase());
                          }
                        }
                        const matchUploader = uploaderStrings.some(str => str.includes(qSubject));

                        const matchSubDocs = doc.subDocuments && doc.subDocuments.some((sd, sdIdx) => {
                          const sdSerial = (sd.serialNumber || sd.srNo || `${assignedSerial || 1}.${sdIdx + 1}`).toString().toLowerCase();
                          const sdUploaderStrings = [];
                          const sdUploader = formatUploaderName(sd);
                          if (sdUploader) sdUploaderStrings.push(sdUploader.toLowerCase());
                          if (sd.uploadedByName) sdUploaderStrings.push(sd.uploadedByName.toString().toLowerCase());
                          if (sd.uploader) sdUploaderStrings.push(sd.uploader.toString().toLowerCase());
                          if (sd.uploadedBy) {
                            if (typeof sd.uploadedBy === 'object') {
                              if (sd.uploadedBy.name) sdUploaderStrings.push(sd.uploadedBy.name.toString().toLowerCase());
                              if (sd.uploadedBy.email) sdUploaderStrings.push(sd.uploadedBy.email.toString().toLowerCase());
                              if (sd.uploadedBy.userId) sdUploaderStrings.push(sd.uploadedBy.userId.toString().toLowerCase());
                              if (sd.uploadedBy.username) sdUploaderStrings.push(sd.uploadedBy.username.toString().toLowerCase());
                            } else {
                              sdUploaderStrings.push(sd.uploadedBy.toString().toLowerCase());
                            }
                          }

                          return (
                            (sd.name && sd.name.toLowerCase().includes(qSubject)) ||
                            (sd.originalName && sd.originalName.toLowerCase().includes(qSubject)) ||
                            sdSerial === cleanSearchNum ||
                            sdSerial === qSubject ||
                            sdUploaderStrings.some(str => str.includes(qSubject))
                          );
                        });

                        if (!matchSerial && !matchName && !matchUploader && !matchSubDocs) return false;
                      }

                      if (qDate) {
                        const docIsoDate = doc.uploadedAt ? new Date(doc.uploadedAt).toISOString().split('T')[0] : '';
                        const docLocalDate = doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString('en-CA') : '';
                        const docCreatedIso = doc.createdAt ? new Date(doc.createdAt).toISOString().split('T')[0] : '';
                        const docCreatedLocal = doc.createdAt ? new Date(doc.createdAt).toLocaleDateString('en-CA') : '';
                        const docExpectedDate = doc.expectedDate || '';

                        const matchDate = docIsoDate === qDate || docLocalDate === qDate || docCreatedIso === qDate || docCreatedLocal === qDate || docExpectedDate === qDate;
                        if (!matchDate) return false;
                      }

                      return true;
                    };

                    if (isSearching) {
                      if (!['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection)) {
                        if (q) {
                          currentFolders = currentFolders.filter(f => f.name.toLowerCase().includes(q));
                        }
                        currentFiles = currentFiles.filter(d => {
                          if (qDate) {
                            const docIsoDate = d.uploadedAt ? new Date(d.uploadedAt).toISOString().split('T')[0] : '';
                            const docLocalDate = d.uploadedAt ? new Date(d.uploadedAt).toLocaleDateString('en-CA') : '';
                            const docCreatedIso = d.createdAt ? new Date(d.createdAt).toISOString().split('T')[0] : '';
                            const docCreatedLocal = d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-CA') : '';
                            const docDate = d.date ? new Date(d.date).toISOString().split('T')[0] : '';
                            const docExpectedDate = d.expectedDate || '';
                            const matchParentDate = docIsoDate === qDate || docLocalDate === qDate || docCreatedIso === qDate || docCreatedLocal === qDate || docDate === qDate || docExpectedDate === qDate;
                            const matchSubDocsDate = d.subDocuments && d.subDocuments.some(sd => {
                              const sdIso = sd.uploadedAt ? new Date(sd.uploadedAt).toISOString().split('T')[0] : '';
                              const sdLocal = sd.uploadedAt ? new Date(sd.uploadedAt).toLocaleDateString('en-CA') : '';
                              const sdCreatedIso = sd.createdAt ? new Date(sd.createdAt).toISOString().split('T')[0] : '';
                              const sdCreatedLocal = sd.createdAt ? new Date(sd.createdAt).toLocaleDateString('en-CA') : '';
                              return sdIso === qDate || sdLocal === qDate || sdCreatedIso === qDate || sdCreatedLocal === qDate;
                            });
                            if (!matchParentDate && !matchSubDocsDate) return false;
                          }

                          if (q) {
                            const uploaderStrings = [];
                            const docUploader = formatUploaderName(d);
                            if (docUploader) uploaderStrings.push(docUploader.toLowerCase());
                            if (d.uploadedByName) uploaderStrings.push(d.uploadedByName.toString().toLowerCase());
                            if (d.uploader) uploaderStrings.push(d.uploader.toString().toLowerCase());
                            if (d.uploadedBy) {
                              if (typeof d.uploadedBy === 'object') {
                                if (d.uploadedBy.name) uploaderStrings.push(d.uploadedBy.name.toString().toLowerCase());
                                if (d.uploadedBy.email) uploaderStrings.push(d.uploadedBy.email.toString().toLowerCase());
                                if (d.uploadedBy.userId) uploaderStrings.push(d.uploadedBy.userId.toString().toLowerCase());
                                if (d.uploadedBy.username) uploaderStrings.push(d.uploadedBy.username.toString().toLowerCase());
                              } else {
                                uploaderStrings.push(d.uploadedBy.toString().toLowerCase());
                              }
                            }
                            const matchParentText = (
                              (d.name && d.name.toLowerCase().includes(q)) ||
                              (d.originalName && d.originalName.toLowerCase().includes(q)) ||
                              (d.subject && d.subject.toLowerCase().includes(q)) ||
                              (d.serialNumber && d.serialNumber.toString().toLowerCase().includes(q)) ||
                              uploaderStrings.some(str => str.includes(q))
                            );
                            const matchSubDocsText = d.subDocuments && d.subDocuments.some(sd => {
                              return (
                                (sd.name && sd.name.toLowerCase().includes(q)) ||
                                (sd.originalName && sd.originalName.toLowerCase().includes(q))
                              );
                            });
                            if (!matchParentText && !matchSubDocsText) return false;
                          }

                          return true;
                        });
                      }
                    }

                    if (['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection) && (generalDocSearch.trim() || generalDocDateSearch.trim())) {
                      currentFiles = currentFiles.map((doc, origIdx) => ({
                        ...doc,
                        displaySerialNo: doc.serialNumber || doc.srNo || doc.serialNo || (origIdx + 1).toString()
                      })).filter(doc => checkDocMatchesPdrFilter(doc, doc.displaySerialNo));
                    }

                    if (currentFolders.length === 0 && currentFiles.length === 0) {
                      return (
                        <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
                          {isSearching ? (
                            <>
                              <div className="flex justify-center text-slate-400">
                                <Search className="h-10 w-10 stroke-1" />
                              </div>
                              <p className="text-slate-600 font-semibold text-sm">
                                No files or folders matching {q && qDate ? `"${generalDocSearch}" on date "${generalDocDateSearch}"` : q ? `"${generalDocSearch}"` : `date "${generalDocDateSearch}"`} found inside {selectedTenderFolder ? `"${selectedTenderFolder}"` : 'Root'}.
                              </p>
                              <button
                                onClick={() => {
                                  setGeneralDocSearch('');
                                  setGeneralDocDateSearch('');
                                }}
                                className="px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-200 font-semibold rounded-xl text-xs transition cursor-pointer"
                              >
                                Clear Search Filter
                              </button>
                            </>
                          ) : (
                            <p className="text-slate-400 font-semibold italic text-sm">
                              This folder is empty. Create a folder or upload documents to get started.
                            </p>
                          )}
                        </div>
                      );
                    }

                    const isNcrSection = activeSection === 'Non-Conformance Report (NCR)';
                    const showRemark = !['Tender Documents', 'Contractual Documents'].includes(activeSection);
                    const showAuthorityAndApproval = !['Tender Documents', 'Contractual Documents', 'Project Documents & Registration', 'Project Communication & Letters', 'Non-Conformance Report (NCR)'].includes(activeSection);

                    const renderFilesTable = (filesList) => {
                      if (!filesList || filesList.length === 0) return null;
                      return (
                        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                          <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
                            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                              <tr>
                                <th scope="col" className="px-3 py-3 whitespace-nowrap text-center w-12 text-slate-500 font-bold text-[11px]">Sr. No.</th>
                                <th scope="col" className={`px-4 py-3 whitespace-nowrap ${isNcrSection ? 'w-[25%]' : showAuthorityAndApproval ? 'w-[28%] md:w-[30%]' : showRemark ? 'w-[42%]' : 'w-[46%]'}`}>Document Title</th>
                                <th scope="col" className={`px-2 py-3 whitespace-nowrap text-center ${isNcrSection ? 'w-[10%]' : showAuthorityAndApproval ? 'w-[11.5%]' : showRemark ? 'w-[16%]' : 'w-[20%]'}`}>Uploaded By</th>
                                <th scope="col" className={`px-2 py-3 whitespace-nowrap text-center ${isNcrSection ? 'w-[10%]' : showAuthorityAndApproval ? 'w-[11.5%]' : showRemark ? 'w-[16%]' : 'w-[20%]'}`}>Date & Time</th>
                                {showRemark && (
                                  <th scope="col" className={`px-2 py-3 whitespace-nowrap text-center ${isNcrSection ? 'w-[9%]' : showAuthorityAndApproval ? 'w-[11.5%]' : 'w-[16%]'}`}>Remark</th>
                                )}
                                {isNcrSection ? (
                                  <>
                                    <th scope="col" className="px-3 py-3 whitespace-nowrap text-center w-[16%]">
                                      NECPL Request to Remove NC
                                    </th>
                                    <th scope="col" className="px-3 py-3 whitespace-nowrap text-center w-[15%]">
                                      Approve Compliance
                                    </th>
                                    <th scope="col" className="px-3 py-3 whitespace-nowrap text-center w-[15%]">
                                      NC Remove & NC Pending
                                    </th>
                                  </>
                                ) : showAuthorityAndApproval ? (
                                  <>
                                    <th scope="col" className="px-2 py-3 whitespace-nowrap text-center w-[11.5%]">Authority</th>
                                    <th scope="col" className="px-2 py-3 whitespace-nowrap text-center w-[11.5%]">Approval</th>
                                  </>
                                ) : null}
                                <th scope="col" className={`px-2 py-3 whitespace-nowrap text-center ${isNcrSection ? 'w-[10%]' : showAuthorityAndApproval ? 'w-[12.5%]' : 'w-[10%]'}`}></th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filesList.map((doc, docIdx) => {
                                const isUnviewed = isDocumentUnviewed(doc);
                                return (
                                  <React.Fragment key={doc._id}>
                                    <tr
                                      draggable={isDragAndDropAllowed}
                                      onDragStart={(e) => {
                                        if (!isDragAndDropAllowed) {
                                          e.preventDefault();
                                          return;
                                        }
                                        handleFileDragStart(e, doc);
                                      }}
                                      onDragEnd={() => {
                                        setDraggedDoc(null);
                                        setDragOverFolderId(null);
                                      }}
                                      className={`transition ${isDragAndDropAllowed ? 'cursor-grab active:cursor-grabbing select-none' : ''} ${isDragAndDropAllowed && draggedDoc?._id === doc._id ? 'opacity-40 bg-sky-100/70 border-2 border-dashed border-sky-400' : ''
                                        } ${isUnviewed
                                          ? 'bg-emerald-50/80 hover:bg-emerald-100/80 border-l-4 border-l-emerald-500 font-medium'
                                          : 'hover:bg-slate-50/50'
                                        }`}
                                    >
                                      <td className="px-3 py-3 text-slate-500 font-bold text-center whitespace-nowrap text-xs">
                                        {doc.displaySerialNo || doc.serialNumber || doc.srNo || doc.serialNo || (docIdx + 1)}
                                      </td>
                                      <td className="px-4 py-3 font-semibold text-slate-800 flex items-center space-x-2.5 min-w-0">
                                        {isDragAndDropAllowed && (
                                          <GripVertical className="h-4 w-4 text-slate-300 group-hover:text-sky-500 cursor-grab flex-shrink-0" title="Drag to move into folder" />
                                        )}
                                        <File className={`h-4 w-4 flex-shrink-0 ${isUnviewed ? 'text-emerald-600' : 'text-slate-400'}`} />
                                        <div className="min-w-0 flex-1">
                                          <div className="flex items-center space-x-1.5 min-w-0">
                                            <button
                                              onClick={() => handleViewGeneralDoc(doc)}
                                              className="text-left font-semibold text-xs text-slate-900 hover:text-sky-600 transition cursor-pointer truncate block max-w-[300px] md:max-w-[420px] lg:max-w-[550px]"
                                              title={doc.name}
                                            >
                                              {doc.name}
                                            </button>
                                            {isUnviewed && (
                                              <span className="px-1.5 py-0.2 bg-emerald-600 text-white text-[9px] font-black rounded uppercase tracking-wider shadow-sm flex-shrink-0 animate-pulse">
                                                NEW
                                              </span>
                                            )}
                                          </div>
                                          <span className="block text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-[300px] md:max-w-[420px] lg:max-w-[550px]" title={`${doc.originalName || ''}${doc.fileSize ? ` (${(doc.fileSize / 1024).toFixed(1)} KB)` : ''}`}>{doc.originalName}{doc.fileSize ? ` • ${(doc.fileSize / 1024).toFixed(1)} KB` : ''}</span>
                                        </div>
                                      </td>




                                      <td className="px-2 py-3 text-slate-700 font-medium text-center whitespace-nowrap">
                                        {formatUploaderName(doc)}
                                      </td>
                                      <td className="px-2 py-3 text-slate-500 text-[11px] text-center whitespace-nowrap">
                                        {['RFI', 'RFI Register', 'RA Bill Tax Invoice'].includes(activeSection) && (
                                          <div className="mb-1 text-center flex justify-center">
                                            {getStructureBadge(doc.category)}
                                          </div>
                                        )}
                                        <div>{doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString() : '-'}</div>
                                        <div className="text-[10px] text-slate-400">{doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</div>
                                      </td>
                                      {showRemark && (
                                        <td className="px-2 py-3 text-center whitespace-nowrap">
                                          {(() => {
                                            const remarkList = doc.remarks && doc.remarks.length > 0
                                              ? doc.remarks
                                              : (doc.remark ? [{ text: doc.remark, userName: formatUploaderName(doc), createdAt: doc.uploadedAt }] : []);
                                            const totalMsgCount = remarkList.length;
                                            const unreadCount = getUnreadRemarksCount(doc);

                                            return (
                                              <button
                                                onClick={() => handleOpenRemarkModal(doc)}
                                                className="inline-flex items-center px-2.5 py-1 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700 transition shadow-sm font-semibold text-[11px] cursor-pointer relative group"
                                                title={unreadCount > 0 ? `${unreadCount} New Unread Remark(s)` : (totalMsgCount > 0 ? `Latest remark: "${remarkList[totalMsgCount - 1].text}"` : 'Add Remark')}
                                              >
                                                <MessageSquare className="mr-1 h-3 w-3 text-amber-600" />
                                                <span>{totalMsgCount > 0 ? 'Remarks' : 'Remark'}</span>
                                                {unreadCount > 0 && (
                                                  <span className="ml-1.5 px-1.5 py-0.2 text-white bg-emerald-600 rounded-full text-[9px] font-bold min-w-[16px] text-center shadow-sm animate-pulse">
                                                    {unreadCount}
                                                  </span>
                                                )}
                                              </button>
                                            );
                                          })()}
                                        </td>
                                      )}
                                       {isNcrSection ? (
                                         renderNcrColumns(doc, false, null)
                                       ) : showAuthorityAndApproval ? (
                                         <>
                                           <td className="px-2 py-3 text-center whitespace-nowrap">
                                             {renderAuthorityDropdown(doc)}
                                           </td>
                                           <td className="px-2 py-3 text-center whitespace-nowrap">
                                             {renderApprovalColumn(doc)}
                                           </td>
                                         </>
                                       ) : null}
                                      <td className="px-2 py-3 text-center whitespace-nowrap">
                                        <div className="flex items-center justify-center space-x-1.5">
                                          <button
                                            onClick={() => handleDownloadGeneralDoc(doc)}
                                            className="inline-flex items-center px-2 py-1 bg-white hover:bg-slate-50 text-sky-700 hover:text-sky-900 border border-sky-200 rounded-lg transition shadow-sm font-semibold text-[11px] cursor-pointer"
                                            title="Download Document"
                                          >
                                            <Download className="mr-1 h-3 w-3" /> Download
                                          </button>

                                          {/* 3 Dots Menu for File */}
                                          <div className="relative inline-block text-left" onMouseDown={(e) => e.stopPropagation()}>
                                            <button
                                              type="button"
                                              data-menu-trigger="true"
                                              onMouseDown={(e) => e.stopPropagation()}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                const docIdentifier = (doc._id || doc.id)?.toString();
                                                if (!docIdentifier) return;
                                                if (activeFileMenuId && String(activeFileMenuId) === String(docIdentifier)) {
                                                  setActiveFileMenuId(null);
                                                  setActiveFileMenuCoords(null);
                                                } else {
                                                  const rect = e.currentTarget.getBoundingClientRect();
                                                  const spaceBelow = window.innerHeight - rect.bottom;
                                                  const menuHeight = isDeleteAllowed ? 78 : 42;
                                                  const openUp = spaceBelow < menuHeight + 10;
                                                  floatingMenuOpenTimeRef.current = Date.now();
                                                  setActiveFileMenuCoords({
                                                    top: openUp ? null : (rect.bottom + 4),
                                                    bottom: openUp ? (window.innerHeight - rect.top + 4) : null,
                                                    right: Math.max(10, window.innerWidth - rect.right)
                                                  });
                                                  setActiveFileMenuId(docIdentifier);
                                                  setActiveSubFileMenuId(null);
                                                  setActiveSubFileMenuCoords(null);
                                                  setActiveFolderMenuId(null);
                                                  setActiveAuthorityDropdownId(null);
                                                  setActiveAuthorityDropdownCoords(null);
                                                }
                                              }}
                                              className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer"
                                              title="More options"
                                            >
                                              <MoreVertical className="h-4 w-4" />
                                            </button>

                                            {Boolean(activeFileMenuId && doc && String(activeFileMenuId) === String(doc._id || doc.id)) && activeFileMenuCoords && createPortal(
                                              <div
                                                data-floating-menu="true"
                                                onClick={(e) => e.stopPropagation()}
                                                onMouseDown={(e) => e.stopPropagation()}
                                                style={{
                                                  position: 'fixed',
                                                  ...(activeFileMenuCoords.top != null ? { top: `${activeFileMenuCoords.top}px` } : {}),
                                                  ...(activeFileMenuCoords.bottom != null ? { bottom: `${activeFileMenuCoords.bottom}px` } : {}),
                                                  right: `${activeFileMenuCoords.right}px`,
                                                  zIndex: 999999
                                                }}
                                                className="bg-white border border-slate-200 rounded-xl shadow-2xl py-1 w-36 text-left text-xs animate-fade-in select-none"
                                              >
                                                <button
                                                  type="button"
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    setRenameFileId(doc._id || doc.id);
                                                    setRenameFileNameInput(doc.name);
                                                    setShowRenameModal(true);
                                                    setActiveFileMenuId(null);
                                                    setActiveFileMenuCoords(null);
                                                  }}
                                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-semibold transition flex items-center cursor-pointer"
                                                >
                                                  Rename
                                                </button>
                                                {isDeleteAllowed && (
                                                  <button
                                                    type="button"
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      if (window.confirm(`Are you sure you want to delete the file "${doc.name}"?`)) {
                                                        handleDeleteDocument(doc._id || doc.id);
                                                      }
                                                      setActiveFileMenuId(null);
                                                      setActiveFileMenuCoords(null);
                                                    }}
                                                    className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-semibold transition flex items-center cursor-pointer"
                                                  >
                                                    <Trash2 className="mr-1.5 h-3.5 w-3.5 text-rose-500" />
                                                    Delete
                                                  </button>
                                                )}
                                              </div>,
                                              document.body
                                            )}
                                          </div>

                                          {/* Plus (+) Button for Uploading Sub-Document / Revision */}
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setSelectedParentDoc(doc);
                                              setSubDocTitleInput('');
                                              setSubDocFileInput(null);
                                              setShowSubDocModal(true);
                                            }}
                                            className="p-1.5 bg-sky-50 hover:bg-sky-100 text-sky-600 hover:text-sky-800 rounded-lg border border-sky-200 transition shadow-sm font-semibold text-xs cursor-pointer flex items-center justify-center"
                                            title="Attach Sub-Document / New Revision"
                                          >
                                            <Plus className="h-4 w-4" />
                                          </button>

                                          {/* Dropdown Chevron toggle icon if parent doc has sub-documents */}
                                          {doc.subDocuments && doc.subDocuments.length > 0 && (
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setExpandedSubDocMap(prev => ({ ...prev, [doc._id]: !prev[doc._id] }));
                                              }}
                                              className={`p-1.5 rounded-lg border transition shadow-sm font-semibold text-xs cursor-pointer flex items-center justify-center ${expandedSubDocMap[doc._id]
                                                ? 'bg-slate-800 text-white border-slate-800'
                                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                                                }`}
                                              title={expandedSubDocMap[doc._id] ? 'Collapse Sub-Documents' : `Expand ${doc.subDocuments.length} Sub-Document(s)`}
                                            >
                                              {expandedSubDocMap[doc._id] ? (
                                                <ChevronDown className="h-4 w-4" />
                                              ) : (
                                                <ChevronRight className="h-4 w-4" />
                                              )}
                                            </button>
                                          )}
                                        </div>
                                      </td>
                                    </tr>

                                    {/* Expanded Sub-Documents Accordion Row */}
                                    {expandedSubDocMap[doc._id] && doc.subDocuments && doc.subDocuments.length > 0 && (
                                      <tr key={`subdocs-${doc._id}`} className="bg-slate-50/90 border-b-2 border-sky-100">
                                        <td colSpan={5 + (showRemark ? 1 : 0) + (isNcrSection ? 3 : showAuthorityAndApproval ? 2 : 0)} className="py-3 px-8">
                                          <div className="pl-6 border-l-3 border-sky-500 space-y-2">
                                            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center space-x-1.5">
                                              <FileText className="h-3.5 w-3.5 text-sky-600" />
                                              <span>Sub-Documents / Revisions ({doc.subDocuments.length})</span>
                                            </div>
                                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                                              <table className="min-w-full divide-y divide-slate-100 text-xs">
                                                <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                                                  <tr>
                                                    <th className="px-3 py-2.5 text-center w-12 text-[10px]">Sr. No.</th>
                                                    <th className="px-4 py-2.5 text-left">Sub-Document Title</th>
                                                    <th className="px-4 py-2.5 text-left">File Info</th>
                                                    <th className="px-4 py-2.5 text-left">Uploaded By</th>
                                                    <th className="px-4 py-2.5 text-left">Upload Date</th>
                                                    {showRemark && (
                                                      <th className="px-4 py-2.5 text-center">Remark</th>
                                                    )}
                                                    {isNcrSection ? (
                                                      <>
                                                        <th className="px-4 py-2.5 text-center">NECPL Request to Remove NC</th>
                                                        <th className="px-4 py-2.5 text-center">Approve Compliance</th>
                                                        <th className="px-4 py-2.5 text-center">NC Remove & NC Pending</th>
                                                      </>
                                                    ) : showAuthorityAndApproval ? (
                                                      <>
                                                        <th className="px-4 py-2.5 text-center">Authority</th>
                                                        <th className="px-4 py-2.5 text-center">Approval</th>
                                                      </>
                                                    ) : null}
                                                    <th className="px-4 py-2.5 text-right">Action</th>
                                                  </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                  {doc.subDocuments.map((subDoc, subIndex) => (
                                                    <tr key={subDoc._id || subIndex} className="hover:bg-slate-50 transition">
                                                      <td className="px-3 py-2.5 text-center font-bold text-slate-500 text-[11px] whitespace-nowrap">
                                                        {subDoc.serialNumber || subDoc.srNo || `${doc.displaySerialNo || doc.serialNumber || doc.srNo || (docIdx + 1)}.${subIndex + 1}`}
                                                      </td>
                                                      <td className="px-4 py-2.5 font-semibold text-slate-800 flex items-center space-x-2 min-w-0">
                                                        <FileText className="h-3.5 w-3.5 text-sky-500 flex-shrink-0" />
                                                        <button
                                                          onClick={() => handleViewGeneralSubDoc(doc, subDoc)}
                                                          className="text-left font-semibold text-xs text-slate-900 hover:text-sky-600 transition cursor-pointer whitespace-nowrap truncate max-w-sm"
                                                          title={`Click to view ${subDoc.name}`}
                                                        >
                                                          {subDoc.name}
                                                        </button>
                                                      </td>
                                                      <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">
                                                        {(subDoc.fileSize / 1024).toFixed(1)} KB
                                                      </td>
                                                      <td className="px-4 py-2.5 text-slate-700 font-medium whitespace-nowrap">
                                                        {formatUploaderName(subDoc)}
                                                      </td>
                                                      <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap">
                                                        {new Date(subDoc.uploadedAt).toLocaleDateString()}
                                                      </td>
                                                      {showRemark && (
                                                        <td className="px-4 py-2.5 text-center whitespace-nowrap">
                                                          {(() => {
                                                            const remarkList = subDoc.remarks && subDoc.remarks.length > 0
                                                              ? subDoc.remarks
                                                              : (subDoc.remark ? [{ text: subDoc.remark, userName: formatUploaderName(subDoc), createdAt: subDoc.uploadedAt }] : []);
                                                            const totalMsgCount = remarkList.length;
                                                            const unreadCount = getUnreadSubDocRemarksCount(doc, subDoc);

                                                            return (
                                                              <button
                                                                onClick={() => handleOpenSubDocRemarkModal(doc, subDoc)}
                                                                className="inline-flex items-center px-2.5 py-1 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700 transition shadow-sm font-semibold text-[11px] cursor-pointer relative group"
                                                                title={unreadCount > 0 ? `${unreadCount} New Unread Remark(s)` : (totalMsgCount > 0 ? `Latest remark: "${remarkList[totalMsgCount - 1].text}"` : 'Add Remark')}
                                                              >
                                                                <MessageSquare className="mr-1 h-3 w-3 text-amber-600" />
                                                                <span>{totalMsgCount > 0 ? 'Remarks' : 'Remark'}</span>
                                                                {unreadCount > 0 && (
                                                                  <span className="ml-1.5 px-1.5 py-0.2 text-white bg-emerald-600 rounded-full text-[9px] font-bold min-w-[16px] text-center shadow-sm animate-pulse">
                                                                    {unreadCount}
                                                                  </span>
                                                                )}
                                                              </button>
                                                            );
                                                          })()}
                                                        </td>
                                                      )}
                                                      {isNcrSection ? (
                                                        renderNcrColumns(subDoc, true, doc)
                                                      ) : showAuthorityAndApproval ? (
                                                        <>
                                                          <td className="px-4 py-2.5 text-center whitespace-nowrap">
                                                            {renderAuthorityDropdown(subDoc, true, doc)}
                                                          </td>
                                                          <td className="px-4 py-2.5 text-center whitespace-nowrap">
                                                            {renderApprovalColumn(subDoc, true, doc)}
                                                          </td>
                                                        </>
                                                      ) : null}
                                                      <td className="px-4 py-2.5 text-right whitespace-nowrap">
                                                        <div className="flex items-center justify-end space-x-1.5">
                                                          <button
                                                            onClick={() => handleDownloadGeneralSubDoc(doc, subDoc)}
                                                            className="inline-flex items-center px-2 py-1 bg-white hover:bg-slate-50 text-sky-700 hover:text-sky-900 border border-sky-200 rounded-lg transition shadow-sm font-semibold text-[11px] cursor-pointer"
                                                            title="Download Sub-Document"
                                                          >
                                                            <Download className="mr-1 h-3 w-3" /> Download
                                                          </button>



                                                          {/* 3 Dots Menu for Sub-Document */}
                                                          <div className="relative inline-block text-left" onMouseDown={(e) => e.stopPropagation()}>
                                                            <button
                                                              type="button"
                                                              data-menu-trigger="true"
                                                              onMouseDown={(e) => e.stopPropagation()}
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                const subDocIdentifier = (subDoc._id || subDoc.id)?.toString();
                                                                if (!subDocIdentifier) return;
                                                                if (activeSubFileMenuId && String(activeSubFileMenuId) === String(subDocIdentifier)) {
                                                                  setActiveSubFileMenuId(null);
                                                                  setActiveSubFileMenuCoords(null);
                                                                } else {
                                                                  const rect = e.currentTarget.getBoundingClientRect();
                                                                  const spaceBelow = window.innerHeight - rect.bottom;
                                                                  const menuHeight = isDeleteAllowed ? 78 : 42;
                                                                  const openUp = spaceBelow < menuHeight + 10;
                                                                  floatingMenuOpenTimeRef.current = Date.now();
                                                                  setActiveSubFileMenuCoords({
                                                                    top: openUp ? null : (rect.bottom + 4),
                                                                    bottom: openUp ? (window.innerHeight - rect.top + 4) : null,
                                                                    right: Math.max(10, window.innerWidth - rect.right)
                                                                  });
                                                                  setActiveSubFileMenuId(subDocIdentifier);
                                                                  setActiveFileMenuId(null);
                                                                  setActiveFileMenuCoords(null);
                                                                  setActiveFolderMenuId(null);
                                                                  setActiveAuthorityDropdownId(null);
                                                                  setActiveAuthorityDropdownCoords(null);
                                                                }
                                                              }}
                                                              className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer"
                                                              title="More options"
                                                            >
                                                              <MoreVertical className="h-4 w-4" />
                                                            </button>

                                                            {Boolean(activeSubFileMenuId && subDoc && String(activeSubFileMenuId) === String(subDoc._id || subDoc.id)) && activeSubFileMenuCoords && createPortal(
                                                              <div
                                                                data-floating-menu="true"
                                                                onClick={(e) => e.stopPropagation()}
                                                                onMouseDown={(e) => e.stopPropagation()}
                                                                style={{
                                                                  position: 'fixed',
                                                                  ...(activeSubFileMenuCoords.top != null ? { top: `${activeSubFileMenuCoords.top}px` } : {}),
                                                                  ...(activeSubFileMenuCoords.bottom != null ? { bottom: `${activeSubFileMenuCoords.bottom}px` } : {}),
                                                                  right: `${activeSubFileMenuCoords.right}px`,
                                                                  zIndex: 999999
                                                                }}
                                                                className="bg-white border border-slate-200 rounded-xl shadow-2xl py-1 w-36 text-left text-xs animate-fade-in select-none"
                                                              >
                                                                <button
                                                                  type="button"
                                                                  onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedParentForSubRename(doc);
                                                                    setSelectedSubDocForRename(subDoc);
                                                                    setSubRenameNameInput(subDoc.name);
                                                                    setRenameSubDocModal(true);
                                                                    setActiveSubFileMenuId(null);
                                                                    setActiveSubFileMenuCoords(null);
                                                                  }}
                                                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-semibold transition flex items-center cursor-pointer"
                                                                >
                                                                  Rename
                                                                </button>
                                                                {isDeleteAllowed && (
                                                                  <button
                                                                    type="button"
                                                                    onClick={(e) => {
                                                                      e.stopPropagation();
                                                                      if (window.confirm(`Are you sure you want to delete the sub-document "${subDoc.name}"?`)) {
                                                                        handleDeleteSubDocument(doc._id || doc.id, subDoc._id || subDoc.id);
                                                                      }
                                                                      setActiveSubFileMenuId(null);
                                                                      setActiveSubFileMenuCoords(null);
                                                                    }}
                                                                    className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-semibold transition flex items-center cursor-pointer"
                                                                  >
                                                                    <Trash2 className="mr-1.5 h-3.5 w-3.5 text-rose-500" />
                                                                    Delete
                                                                  </button>
                                                                )}
                                                              </div>,
                                                              document.body
                                                            )}
                                                          </div>
                                                        </div>
                                                      </td>
                                                    </tr>
                                                  ))}
                                                </tbody>
                                              </table>
                                            </div>
                                          </div>
                                        </td>
                                      </tr>
                                    )}
                                  </React.Fragment>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      );
                    };

                    const renderFolderTreeItem = (folder, depth = 0) => {
                      const folderName = folder.name;
                      const childFolders = tenderFolders.filter(f => {
                        if (isStructureScoped && !matchesFolderStructure(f, activeProjectStructure)) return false;
                        const pid = f.parentFolder ? (typeof f.parentFolder === 'object' ? (f.parentFolder._id || f.parentFolder.id) : f.parentFolder) : null;
                        return pid && folder._id && pid.toString() === folder._id.toString();
                      });
                      let allDocsInFolder = tenderDocs.filter(d => {
                        if (isStructureScoped && !matchesStructure(d, activeProjectStructure)) return false;
                        if (!d.folder) return false;
                        const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                        return docFolder === folder._id || docFolder === folderName || (folder._id && docFolder.toString() === folder._id.toString());
                      });

                      if (activeSection === 'Contractual Documents') {
                        const seenNames = new Set();
                        const uniqueDocs = [];
                        for (const doc of allDocsInFolder) {
                          const key = (doc.name || doc.originalName || '').trim().toLowerCase();
                          if (key && !seenNames.has(key)) {
                            seenNames.add(key);
                            uniqueDocs.push(doc);
                          } else if (!key) {
                            uniqueDocs.push(doc);
                          }
                        }
                        allDocsInFolder = uniqueDocs;
                      }

                      const folderDocs = allDocsInFolder.map((doc, origIdx) => {
                        const assignedSerialNo = doc.serialNumber || doc.srNo || doc.serialNo || (origIdx + 1).toString();
                        return {
                          ...doc,
                          displaySerialNo: assignedSerialNo
                        };
                      }).filter(d => {
                        if (['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection)) {
                          return checkDocMatchesPdrFilter(d, d.displaySerialNo);
                        }
                        return true;
                      });

                      const doesFolderOrDescendantsHaveMatches = (fId, fName) => {
                        const docs = tenderDocs.filter(d => {
                          if (isStructureScoped && !matchesStructure(d, activeProjectStructure)) return false;
                          if (!d.folder) return false;
                          const docFolder = typeof d.folder === 'object' ? (d.folder._id || d.folder.id) : d.folder;
                          return docFolder === fId || docFolder === fName || (fId && docFolder.toString() === fId.toString());
                        });
                        if (docs.some((d, idx) => checkDocMatchesPdrFilter(d, d.serialNumber || d.srNo || d.serialNo || (idx + 1).toString()))) {
                          return true;
                        }
                        const kids = tenderFolders.filter(c => {
                          if (isStructureScoped && !matchesFolderStructure(c, activeProjectStructure)) return false;
                          const pid = c.parentFolder ? (typeof c.parentFolder === 'object' ? (c.parentFolder._id || c.parentFolder.id) : c.parentFolder) : null;
                          return pid && fId && pid.toString() === fId.toString();
                        });
                        return kids.some(k => doesFolderOrDescendantsHaveMatches(k._id, k.name));
                      };

                      const isFilterActiveInPDR = ['Project Documents & Registration', 'Project Communication & Letters'].includes(activeSection) && Boolean(generalDocSearch.trim() || generalDocDateSearch.trim());
                      const totalCount = childFolders.length + (isFilterActiveInPDR ? folderDocs.length : allDocsInFolder.length);
                      const folderHasUnread = folderDocs.some(hasUnreadRemarks);
                      const hasMatchesInSubtree = isFilterActiveInPDR && (folderDocs.length > 0 || doesFolderOrDescendantsHaveMatches(folder._id, folder.name));
                      const isExpanded = !!expandedFoldersMap[folder._id] || hasMatchesInSubtree;
                      const isDragTarget = dragOverFolderId === folder._id;

                      const isFolderOrChildMenuOpen = (f) => {
                        if (!activeFolderMenuId) return false;
                        if ((f._id || f.id)?.toString() === activeFolderMenuId.toString()) return true;
                        const children = tenderFolders.filter(child => {
                          if (isStructureScoped && !matchesFolderStructure(child, activeProjectStructure)) return false;
                          const pid = child.parentFolder ? (typeof child.parentFolder === 'object' ? (child.parentFolder._id || child.parentFolder.id) : child.parentFolder) : null;
                          return pid && f._id && pid.toString() === f._id.toString();
                        });
                        return children.some(c => isFolderOrChildMenuOpen(c));
                      };

                      const isDefaultCategoryFolder = (folderObj) => {
                        if (!folderObj) return false;
                        const pid = folderObj.parentFolder ? (typeof folderObj.parentFolder === 'object' ? (folderObj.parentFolder._id || folderObj.parentFolder.id) : folderObj.parentFolder) : null;
                        if (pid) return false;

                        const secKey = getApiSectionName(activeSection);
                        const defaultCategoryMap = {
                          mep: ['operation and maintenance manuals', 'e & m submissions'],
                          monitor: [
                            'initial program and works program',
                            'monthly program update',
                            'three month rolling program',
                            'three week rolling program',
                            'monthly progress report',
                            'method statements',
                            'interface management plan',
                            'monitoring, protection'
                          ],
                          drawing: ['works drawings', 'as built drawings', 'construction reference drawings'],
                          quality: ['quality plan', 'quality control register', 'reports of quarterly quality audits', 'materials submissions', 'materials and workmanship test'],
                          ehs: ['safety plan', 'environment plan'],
                          registrations: ['minutes of meeting', 'letter correspondence', 'all other submittals'],
                          ncr: ['ncr reports', 'corrective actions', 'closure & verification']
                        };

                        const defaults = defaultCategoryMap[secKey] || [];
                        const nameLower = (folderObj.name || '').trim().toLowerCase();
                        const unnumbered = nameLower.replace(/^\d+\.\s*/, '');

                        return defaults.some(d => nameLower.includes(d) || unnumbered.includes(d) || d.includes(unnumbered));
                      };

                      const hasActiveMenu = isFolderOrChildMenuOpen(folder);
                      const isThisFolderMenuOpen = activeFolderMenuId === folder._id;
                      const hasChildActiveMenu = hasActiveMenu && !isThisFolderMenuOpen;

                      return (
                        <div
                          key={folder._id}
                          className={`rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 relative ${isThisFolderMenuOpen ? 'z-50 overflow-visible' : hasChildActiveMenu ? 'z-40 overflow-visible' : 'z-10'
                            }`}
                        >
                          {/* Collapsible Folder Header Bar */}
                          <div
                            onClick={() => {
                              setExpandedFoldersMap(prev => ({
                                ...prev,
                                [folder._id]: !prev[folder._id]
                              }));
                            }}
                            onDragOver={(e) => {
                              if (isDragAndDropAllowed) handleFolderDragOver(e, folder._id);
                            }}
                            onDragLeave={(e) => {
                              if (isDragAndDropAllowed) handleFolderDragLeave(e, folder._id);
                            }}
                            onDrop={(e) => {
                              if (isDragAndDropAllowed) handleFolderDrop(e, folder);
                            }}
                            className={`flex items-center justify-between px-4 py-3 cursor-pointer select-none border-b border-slate-100 transition-all duration-150 group relative ${isExpanded ? 'rounded-t-2xl' : 'rounded-2xl'
                              } ${isThisFolderMenuOpen ? 'z-50 overflow-visible' : 'z-20'
                              } ${isDragTarget
                                ? 'bg-sky-50/90 border-sky-400 ring-2 ring-sky-200'
                                : 'bg-slate-100/90 hover:bg-slate-200/90'
                              }`}
                          >
                            {isDragTarget && (
                              <div className="absolute inset-0 bg-sky-500/10 backdrop-blur-[1px] border-2 border-dashed border-sky-600 rounded-xl flex items-center justify-center space-x-2 text-sky-800 font-extrabold text-xs z-30 animate-pulse pointer-events-none">
                                <Folder className="h-4 w-4 fill-current text-sky-600" />
                                <span>Move "{draggedDocRef.current?.name || draggedDoc?.name || 'file'}" here</span>
                              </div>
                            )}

                            <div className="flex items-center space-x-3 min-w-0">
                              <div className="p-1 text-slate-600 group-hover:text-slate-900 transition flex-shrink-0">
                                {isExpanded ? (
                                  <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                                ) : (
                                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                                )}
                              </div>

                              <div className="flex items-center space-x-2.5 min-w-0">
                                <h4 className="font-bold text-slate-900 text-sm group-hover:text-sky-600 transition truncate" title={folderName}>
                                  {folderName}
                                </h4>
                                {folderHasUnread && (
                                  <span className="px-2 py-0.5 bg-rose-100 text-rose-800 border border-rose-200 text-[10px] font-bold rounded-full animate-pulse">
                                    New Remark
                                  </span>
                                )}
                                <span className="px-2 py-0.5 bg-slate-200/80 text-slate-700 text-[11px] font-bold rounded-full">
                                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                                </span>
                              </div>
                            </div>

                            {/* Options menu for Folder */}
                            <div className="relative z-[999]" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
                              <button
                                data-menu-trigger="true"
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const folderId = (folder._id || folder.id)?.toString();
                                  if (activeFolderMenuId && String(activeFolderMenuId) === String(folderId)) {
                                    setActiveFolderMenuId(null);
                                  } else {
                                    floatingMenuOpenTimeRef.current = Date.now();
                                    setActiveFolderMenuId(folderId);
                                    setActiveFileMenuId(null);
                                    setActiveFileMenuCoords(null);
                                    setActiveSubFileMenuId(null);
                                    setActiveSubFileMenuCoords(null);
                                    setActiveAuthorityDropdownId(null);
                                    setActiveAuthorityDropdownCoords(null);
                                  }
                                }}
                                className="p-1 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer"
                                title="Folder Options"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </button>

                              {Boolean(activeFolderMenuId && folder && String(activeFolderMenuId) === String(folder._id || folder.id)) && (
                                <div
                                  data-floating-menu="true"
                                  className="absolute right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl py-1 w-36 z-[9999] animate-fade-in text-xs"
                                >
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      e.preventDefault();
                                      setTargetParentFolderForCreate(folder);
                                      setTargetCategoryForCreateFolder((folder._id || folder.id).toString());
                                      setTenderFolderNameInput('');
                                      setShowTenderFolderModal(true);
                                      setActiveFolderMenuId(null);
                                    }}
                                    className="w-full text-left px-3.5 py-2 hover:bg-slate-50 text-slate-700 font-semibold transition flex items-center cursor-pointer"
                                  >
                                    <Folder className="mr-2 h-3.5 w-3.5 text-amber-500 fill-current" />
                                    Create Folder
                                  </button>
                                  {!isDefaultCategoryFolder(folder) && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setRenameFolderId(folder._id);
                                        setRenameFolderNameInput(folderName);
                                        setShowRenameFolderModal(true);
                                        setActiveFolderMenuId(null);
                                      }}
                                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 text-slate-700 font-semibold transition flex items-center cursor-pointer"
                                    >
                                      Rename
                                    </button>
                                  )}
                                  {isDeleteAllowed && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm(`Are you sure you want to delete the folder "${folderName}" and all of its files?`)) {
                                          handleDeleteFolder(folder._id);
                                        }
                                        setActiveFolderMenuId(null);
                                      }}
                                      className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-semibold transition flex items-center cursor-pointer"
                                    >
                                      Delete
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Expanded Folder Content */}
                          {isExpanded && (
                            <div className={`p-4 bg-slate-50/50 space-y-4 rounded-b-2xl relative ${hasChildActiveMenu ? 'z-30 overflow-visible' : 'z-10'
                              }`}>
                              {/* Sub-Folders inside this folder */}
                              {childFolders.length > 0 && (
                                <div className="space-y-3 pl-2 md:pl-4 border-l-2 border-sky-300">
                                  {childFolders.map(childFolder => renderFolderTreeItem(childFolder, depth + 1))}
                                </div>
                              )}

                              {/* Files inside this folder */}
                              {folderDocs.length > 0 && (
                                renderFilesTable(folderDocs)
                              )}

                              {childFolders.length === 0 && folderDocs.length === 0 && (
                                <p className="text-xs text-slate-400 font-semibold italic text-center py-4">
                                  {isFilterActiveInPDR ? 'No matching documents found in this folder.' : 'This folder is empty.'}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    };

                    return (
                      <div className="space-y-6">
                        {currentFolders.length > 0 && (
                          <div className="space-y-3">
                            {currentFolders.map(folder => renderFolderTreeItem(folder, 0))}
                          </div>
                        )}
                        {currentFiles.length > 0 && (
                          <div className="space-y-2">
                            {currentFolders.length > 0 && (
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 pl-1">
                                Files ({currentFiles.length})
                              </h4>
                            )}
                            {renderFilesTable(currentFiles)}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </>
              )}
            </div>
          ) : (
            <>

              {/* Tab Selector */}
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('matrix')}
                  className={`pb-3 px-6 text-sm font-semibold transition border-b-2 flex items-center space-x-2 ${activeTab === 'matrix' ? 'border-sky-500 text-sky-655 text-sky-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Submittal Matrix ({sectionMatrix.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`pb-3 px-6 text-sm font-semibold transition border-b-2 flex items-center space-x-2 ${activeTab === 'documents' ? 'border-sky-500 text-sky-655 text-sky-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Documents Register ({sectionDocs.length})</span>
                </button>
              </div>

              {/* Matrix List Tab */}
              {activeTab === 'matrix' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="sticky top-0 z-20 flex justify-between items-center bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-md">
                    <div className="relative w-80">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-400" />
                      </span>
                      <input
                        type="text"
                        placeholder="Filter Matrix by Code or Name..."
                        value={matrixSearch}
                        onChange={(e) => setMatrixSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 block w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs focus:bg-white"
                      />
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Showing {sectionMatrix.length} requirements under {activeSection}
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                        <tr>
                          <th scope="col" className="px-6 py-4 border-r border-slate-100 w-28">Code</th>
                          <th scope="col" className="px-6 py-4 border-r border-slate-100">MMRCL Submittal Description</th>
                          <th scope="col" className="px-6 py-4 text-center border-r border-slate-100" colSpan="3">Expected Paper Copies</th>
                          <th scope="col" className="px-6 py-4 text-center border-r border-slate-100">Expected Electronic</th>
                          <th scope="col" className="px-6 py-4 text-center border-r border-slate-100">Upload Progress</th>
                          {currentUser.role !== 'Contractor' && (
                            <th scope="col" className="px-6 py-4 text-right">Action</th>
                          )}
                        </tr>
                        <tr className="bg-slate-50/50 text-xs text-center border-t border-slate-100">
                          <td className="border-r border-slate-100"></td>
                          <td className="border-r border-slate-100"></td>
                          <td className="py-2 border-r border-slate-100 font-bold text-slate-500">A1</td>
                          <td className="py-2 border-r border-slate-100 font-bold text-slate-500">A3</td>
                          <td className="py-2 border-r border-slate-100 font-bold text-slate-500">A4</td>
                          <td className="border-r border-slate-100"></td>
                          <td className="border-r border-slate-100"></td>
                          {currentUser.role !== 'Contractor' && <td></td>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {sectionMatrix.length === 0 ? (
                          <tr>
                            <td colSpan="8" className="text-center py-12 text-slate-400 font-semibold italic text-sm">
                              No requirements found for this section.
                            </td>
                          </tr>
                        ) : (
                          sectionMatrix.map((item) => (
                            <tr key={item._id} className="hover:bg-slate-50/50 transition">
                              <td className="px-6 py-3.5 font-bold text-slate-600 border-r border-slate-100 text-sm">
                                {item.code}
                              </td>
                              <td className="px-6 py-3.5 font-bold text-slate-800 border-r border-slate-100 text-sm">
                                {item.name}
                                {item.reference && (
                                  <span className="block text-xs text-slate-400 mt-0.5 italic font-normal">
                                    Ref: {item.reference}
                                  </span>
                                )}
                              </td>
                              <td className="px-2 py-3.5 text-center text-slate-700 border-r border-slate-100 text-sm font-semibold">
                                {item.paperCopies.A1 > 0 ? item.paperCopies.A1 : '-'}
                              </td>
                              <td className="px-2 py-3.5 text-center text-slate-700 border-r border-slate-100 text-sm font-semibold">
                                {item.paperCopies.A3 > 0 ? item.paperCopies.A3 : '-'}
                              </td>
                              <td className="px-2 py-3.5 text-center text-slate-700 border-r border-slate-100 text-sm font-semibold">
                                {item.paperCopies.A4 > 0 ? item.paperCopies.A4 : '-'}
                              </td>
                              <td className="px-6 py-3.5 text-center text-slate-700 border-r border-slate-100 font-bold text-sm">
                                {item.electronicCopies > 0 ? item.electronicCopies : 'None'}
                              </td>
                              <td className="px-6 py-3.5 text-center border-r border-slate-100">
                                {item.stats?.total > 0 ? (
                                  <div className="flex flex-col items-center">
                                    <span className="px-2.5 py-0.5 rounded-full font-bold text-xs bg-sky-50 text-sky-700 border border-sky-100 mb-1">
                                      {item.stats.total} Uploaded
                                    </span>
                                    <div className="flex space-x-1.5">
                                      {item.stats.approved > 0 && (
                                        <span className="text-xs text-green-600 font-bold">{item.stats.approved} Appr</span>
                                      )}
                                      {item.stats.pending > 0 && (
                                        <span className="text-xs text-amber-600 font-bold">{item.stats.pending} Pend</span>
                                      )}
                                      {item.stats.commentsIssued > 0 && (
                                        <span className="text-xs text-rose-600 font-bold">{item.stats.commentsIssued} Comm</span>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-slate-400 font-semibold italic text-xs">No Submissions</span>
                                )}
                              </td>
                              {currentUser.role !== 'Contractor' && (
                                <td className="px-6 py-3.5 text-right">
                                  <button
                                    onClick={() => {
                                      setSelectedMatrixItem(item);
                                      setShowUploadModal(true);
                                    }}
                                    className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white transition font-bold rounded-lg flex items-center ml-auto text-xs shadow-sm"
                                  >
                                    <UploadCloud className="mr-1.5 h-4 w-4" /> Upload File
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Documents Register Tab */}
              {activeTab === 'documents' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="sticky top-0 z-20 flex justify-between items-center bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-md gap-4 flex-wrap">
                    <div className="relative flex-1 max-w-sm">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-400" />
                      </span>
                      <input
                        type="text"
                        placeholder="Search by Title, Doc #, or Matrix..."
                        value={docSearch}
                        onChange={(e) => setDocSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 block w-full bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs focus:bg-white"
                      />
                    </div>

                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-slate-500 font-medium">Status:</span>
                      <div className="flex bg-slate-50 border border-slate-200 rounded-lg p-1 space-x-1">
                        {['All', 'Pending', 'Comments Issued', 'Transmitted', 'Approved'].map(statusName => (
                          <button
                            key={statusName}
                            onClick={() => setStatusFilter(statusName)}
                            className={`px-2.5 py-1 rounded transition font-semibold ${statusFilter === statusName ? 'bg-white text-sky-700 shadow-sm border border-slate-200/60' : 'text-slate-500 hover:text-slate-800'}`}
                          >
                            {statusName}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                        <tr>
                          <th scope="col" className="px-6 py-4">Doc ID / Title</th>
                          <th scope="col" className="px-6 py-4">Matrix Requirement</th>
                          <th scope="col" className="px-6 py-4 text-center">Current Revision</th>
                          <th scope="col" className="px-6 py-4 text-center">Transmission Status</th>
                          <th scope="col" className="px-6 py-4 text-center">Paper Audit</th>
                          <th scope="col" className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {sectionDocs.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="text-center py-12 text-slate-400 font-semibold italic text-sm">
                              No document packages matched the filters for this section.
                            </td>
                          </tr>
                        ) : (
                          sectionDocs.map((doc) => {
                            const latestVersion = doc.versions[doc.versions.length - 1];
                            const expectedPaper = doc.submittalMatrixId?.paperCopies || { A1: 0, A3: 0, A4: 0 };
                            const receivedPaper = latestVersion?.hardCopiesReceived || { A1: 0, A3: 0, A4: 0 };

                            const paperMet =
                              receivedPaper.A1 >= expectedPaper.A1 &&
                              receivedPaper.A3 >= expectedPaper.A3 &&
                              receivedPaper.A4 >= expectedPaper.A4;

                            let statusBadge = '';
                            if (doc.status === 'Pending Engineer Review') {
                              statusBadge = 'bg-amber-50 text-amber-600 border-amber-200';
                            } else if (doc.status === 'Engineer Reviewed - Comments Issued') {
                              statusBadge = 'bg-rose-50 text-rose-600 border-rose-200';
                            } else if (doc.status === 'Transmitted to Employer') {
                              statusBadge = 'bg-blue-50 text-blue-600 border-blue-200 animate-pulse';
                            } else if (['Employer Approved', 'Approved with Comments'].includes(doc.status)) {
                              statusBadge = 'bg-emerald-50 text-emerald-650 text-emerald-600 border-emerald-200';
                            } else {
                              statusBadge = 'bg-slate-100 text-slate-655 text-slate-500 border-slate-200';
                            }

                            return (
                              <tr key={doc._id} className="hover:bg-slate-50/50 transition align-top">
                                <td className="px-6 py-4 max-w-xs">
                                  <span className="font-bold text-slate-900 block text-sm tracking-tight">{doc.documentNumber}</span>
                                  {latestVersion ? (
                                    <button
                                      onClick={() => handleViewRegisterDoc(doc, latestVersion)}
                                      className="text-slate-800 hover:text-sky-600 font-semibold block text-xs mt-0.5 text-left transition cursor-pointer whitespace-normal break-all break-words leading-snug max-w-xs"
                                      title="Click to view document"
                                    >
                                      {doc.title}
                                    </button>
                                  ) : (
                                    <span className="text-slate-700 block text-xs mt-0.5 whitespace-normal break-all break-words leading-snug max-w-xs">{doc.title}</span>
                                  )}
                                  <span className="text-xs text-slate-400 block mt-1">
                                    Uploaded {new Date(latestVersion?.uploadedAt).toLocaleDateString()} by {doc.creator?.name}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="block font-semibold text-slate-800 text-sm">{doc.submittalMatrixId?.code}</span>
                                  <span className="block text-xs text-slate-500 line-clamp-1">{doc.submittalMatrixId?.name}</span>
                                </td>
                                <td className="px-6 py-4 text-center font-bold text-slate-800 text-sm">
                                  Rev {doc.currentRevision}
                                </td>
                                <td className="px-6 py-4 text-center">
                                  <span className={`px-2.5 py-1 rounded-full font-semibold text-[10px] border ${statusBadge}`}>
                                    {doc.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                  {expectedPaper.A1 === 0 && expectedPaper.A3 === 0 && expectedPaper.A4 === 0 ? (
                                    <span className="text-slate-400 italic">Not Required</span>
                                  ) : (
                                    <div className="flex flex-col items-center">
                                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${paperMet ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                                        {paperMet ? 'Verified Complete' : 'Incomplete Print'}
                                      </span>
                                      <span className="text-[10px] text-slate-400 mt-1 font-medium">
                                        A1: {receivedPaper.A1}/{expectedPaper.A1} | A3: {receivedPaper.A3}/{expectedPaper.A3} | A4: {receivedPaper.A4}/{expectedPaper.A4}
                                      </span>
                                    </div>
                                  )}
                                </td>
                                <td className="px-6 py-4 text-right space-y-1.5">
                                  <div className="flex justify-end space-x-1.5">
                                    {latestVersion && (
                                      <button
                                        onClick={() => handleDownloadSecureFile(documentsAPI.getDownloadUrl(latestVersion._id), latestVersion.originalName || doc.title)}
                                        className="p-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-200 transition shadow-sm flex items-center justify-center"
                                        title="Download File"
                                      >
                                        <Download className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                    <button
                                      onClick={() => openHistoryModal(doc)}
                                      className="p-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-200 transition shadow-sm flex items-center justify-center"
                                      title="Audit Timeline History"
                                    >
                                      <History className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => openPrintReceipt(doc)}
                                      className="p-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-200 transition shadow-sm flex items-center justify-center"
                                      title="Print Handover Record / PDF"
                                    >
                                      <Printer className="h-3.5 w-3.5" />
                                    </button>
                                  </div>

                                  <div className="flex justify-end flex-wrap gap-1 pt-1.5">
                                    {currentUser.role === 'Contractor' && doc.status === 'Engineer Reviewed - Comments Issued' && (
                                      <button
                                        onClick={() => setSelectedDocForRevision(doc)}
                                        className="px-2 py-1 bg-sky-600 text-white hover:bg-sky-700 rounded text-[10px] font-bold transition flex items-center"
                                      >
                                        <UploadCloud className="mr-1 h-3 w-3" /> Re-Submit
                                      </button>
                                    )}

                                    {currentUser.role === 'Site Engineer' && (
                                      <>
                                        {doc.status === 'Pending Engineer Review' && (
                                          <>
                                            <button
                                              onClick={() => {
                                                setSelectedDocForReview(doc);
                                                setReviewStatus('Approved');
                                                setShowReviewModal(true);
                                              }}
                                              className="px-2 py-1 bg-green-600 text-white hover:bg-green-700 rounded text-[10px] font-bold transition"
                                            >
                                              Review
                                            </button>
                                            <button
                                              onClick={() => {
                                                setSelectedDocForTransmit(doc);
                                                setTransmitToRole("Employer's Office");
                                                setShowTransmitModal(true);
                                              }}
                                              className="px-2 py-1 bg-blue-600 text-white hover:bg-blue-700 rounded text-[10px] font-bold transition"
                                            >
                                              Transmit
                                            </button>
                                          </>
                                        )}

                                        {expectedPaper.A1 + expectedPaper.A3 + expectedPaper.A4 > 0 && (
                                          <button
                                            onClick={() => {
                                              setSelectedDocForVerify(doc);
                                              setVerifyA1(receivedPaper.A1);
                                              setVerifyA3(receivedPaper.A3);
                                              setVerifyA4(receivedPaper.A4);
                                              setShowVerifyModal(true);
                                            }}
                                            className="px-2 py-1 bg-white border border-slate-200 text-slate-600 hover:border-sky-500 hover:text-sky-600 rounded text-[10px] font-bold transition shadow-sm"
                                          >
                                            Verify Paper
                                          </button>
                                        )}

                                        <button
                                          onClick={() => {
                                            setSelectedDocForShare(doc);
                                            setSelectedVersionForShare(latestVersion);
                                            setSharePasscode('');
                                            setGeneratedShareLink('');
                                            setShowShareModal(true);
                                          }}
                                          className="px-2 py-1 bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-600 hover:text-white rounded text-[10px] font-bold transition flex items-center"
                                        >
                                          <Share2 className="mr-1 h-3 w-3" /> Share
                                        </button>
                                      </>
                                    )}

                                    {currentUser.role === "Employer's Office" && doc.status === 'Transmitted to Employer' && (
                                      <button
                                        onClick={() => {
                                          setSelectedDocForReview(doc);
                                          setReviewStatus('Approved');
                                          setShowReviewModal(true);
                                        }}
                                        className="px-2 py-1 bg-green-600 text-white hover:bg-green-700 rounded text-[10px] font-bold transition"
                                      >
                                        Submit Review
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </main>

        <footer className="border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500 bg-slate-950/20 flex-shrink-0">
          <p>© 2026 MMRCL PMIS Registry Portal. Built according to Employer's Requirements.</p>
        </footer>
      </div>

      {/* ========================================================================= */}
      {/* MODAL WINDOWS */}
      {/* ========================================================================= */}

      {/* 1. UPLOAD FILE MODAL (Initial creation) */}
      {showUploadModal && selectedMatrixItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Create PMIS Submittal</h3>
                <p className="text-xs text-slate-400">{selectedMatrixItem.code}: {selectedMatrixItem.name}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFile(null);
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleDocUpload} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Document / Drawing Title</label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Three Month Rolling Plan Rev 0"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Drawing/Submittal Number (Unique ID)</label>
                <input
                  type="text"
                  required
                  value={uploadDocNumber}
                  onChange={(e) => setUploadDocNumber(e.target.value)}
                  placeholder="e.g. MMRCL-CON-3MRP-0001"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Revision Label</label>
                <input
                  type="text"
                  required
                  disabled
                  value="0"
                  className="w-full bg-slate-950/60 border border-slate-850 rounded-lg p-2 text-slate-500 cursor-not-allowed font-semibold text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Comments / Submission Message</label>
                <textarea
                  value={uploadComments}
                  onChange={(e) => setUploadComments(e.target.value)}
                  rows="3"
                  placeholder="Provide submittal comments or references..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                ></textarea>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Select Electronic File (PDF, Word, Excel, PPT, DWG, ZIP)</label>
                <input
                  type="file"
                  required
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  className="w-full text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-500/10 file:text-sky-400 hover:file:bg-sky-500/20 cursor-pointer pt-2"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Submit Submittal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tender Document Upload Modal */}
      {showTenderUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Upload Document</h3>
                <p className="text-xs text-sky-400 font-medium">
                  Target Folder: {
                    tenderUploadCategory
                      ? tenderUploadCategory.replace(/^\d+\.\s*/, '')
                      : (selectedTenderFolder || 'Root (No Folder)')
                  }
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowTenderUploadModal(false);
                  setTenderUploadFile(null);
                  setTenderUploadName('');
                  setTenderUploadCategory('');
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleTenderUpload} className="space-y-4 text-xs text-slate-300">
              {(() => {
                const rawList = [
                  ...tenderFolders
                    .filter(f => !isStructureScoped || matchesFolderStructure(f, activeProjectStructure))
                    .map(f => f.name)
                    .filter(Boolean),
                  ...(sectionCategoriesMap[activeSection] || [])
                ];
                const seen = new Set();
                const uniqueCategories = [];
                for (const item of rawList) {
                  if (!item) continue;
                  const normalized = item.trim().replace(/^\d+\.\s*/, '').toLowerCase();
                  if (!seen.has(normalized)) {
                    seen.add(normalized);
                    const matchedFolder = tenderFolders.find(f => (!isStructureScoped || matchesFolderStructure(f, activeProjectStructure)) && (f.name || '').trim().replace(/^\d+\.\s*/, '').toLowerCase() === normalized);
                    uniqueCategories.push(matchedFolder ? matchedFolder.name : item.replace(/^\d+\.\s*/, ''));
                  }
                }

                if (uniqueCategories.length === 0) return null;

                return (
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Category / Target Folder</label>
                    <select
                      value={tenderUploadCategory}
                      onChange={(e) => setTenderUploadCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs cursor-pointer"
                    >
                      <option value="">-- Select Category / Folder --</option>
                      {uniqueCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })()}

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Document Name / Title</label>
                <input
                  type="text"
                  required
                  value={tenderUploadName}
                  onChange={(e) => setTenderUploadName(e.target.value)}
                  placeholder="e.g. Addendum 4 or Tender Drawing Section"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Select File (PDF, Word, Excel, PPT, ZIP, DWG)</label>
                <input
                  type="file"
                  required
                  onChange={(e) => setTenderUploadFile(e.target.files[0])}
                  className="w-full text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-500/10 file:text-sky-400 hover:file:bg-sky-500/20 cursor-pointer pt-2"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowTenderUploadModal(false);
                    setTenderUploadFile(null);
                    setTenderUploadName('');
                    setTenderUploadCategory('');
                  }}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={tenderUploading}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50"
                >
                  {tenderUploading ? 'Uploading...' : 'Upload File'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tender Folder Create Modal */}
      {showTenderFolderModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {targetParentFolderForCreate ? 'Create Sub-Folder' : 'Create New Folder'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {targetParentFolderForCreate ? (
                    <span>Inside Parent Category/Folder: <strong className="text-sky-400 font-semibold">{targetParentFolderForCreate.name}</strong></span>
                  ) : (
                    `Add a new root folder to ${activeSection} Ledger`
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowTenderFolderModal(false);
                  setTenderFolderNameInput('');
                  setTargetParentFolderForCreate(null);
                  setTargetCategoryForCreateFolder('ROOT');
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTenderFolder} className="space-y-4 text-xs text-slate-300">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">
                  Select Location / Category
                </label>
                <select
                  value={targetCategoryForCreateFolder}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTargetCategoryForCreateFolder(val);
                    if (val === 'ROOT') {
                      setTargetParentFolderForCreate(null);
                    } else {
                      const found = tenderFolders.find(f => (f._id || f.id)?.toString() === val);
                      if (found) setTargetParentFolderForCreate(found);
                    }
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs cursor-pointer"
                >
                  <option value="ROOT">-- Outside of all categories (Root Level) --</option>
                  {tenderFolders
                    .filter(f => !f.parentFolder && (!isStructureScoped || matchesFolderStructure(f, activeProjectStructure)))
                    .map((catFolder) => (
                      <option key={catFolder._id || catFolder.id} value={(catFolder._id || catFolder.id).toString()}>
                        {catFolder.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Folder Name</label>
                <input
                  type="text"
                  required
                  value={tenderFolderNameInput}
                  onChange={(e) => setTenderFolderNameInput(e.target.value)}
                  placeholder={targetParentFolderForCreate ? `e.g. Subfolder inside ${targetParentFolderForCreate.name}` : "e.g. New Folder"}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowTenderFolderModal(false);
                    setTenderFolderNameInput('');
                    setTargetParentFolderForCreate(null);
                    setTargetCategoryForCreateFolder('ROOT');
                  }}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={tenderFolderCreating}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50"
                >
                  {tenderFolderCreating ? 'Creating...' : 'Create Folder'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* General Doc Rename Modal */}
      {showRenameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Rename File</h3>
                <p className="text-xs text-slate-400">Update file title in the system</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowRenameModal(false);
                  setRenameFileNameInput('');
                  setRenameFileId(null);
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRenameDocument} className="space-y-4 text-xs text-slate-300">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">New Title</label>
                <input
                  type="text"
                  required
                  value={renameFileNameInput}
                  onChange={(e) => setRenameFileNameInput(e.target.value)}
                  placeholder="e.g. Volume 2 Revised Edition"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowRenameModal(false);
                    setRenameFileNameInput('');
                    setRenameFileId(null);
                  }}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={renameFileSaving}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50"
                >
                  {renameFileSaving ? 'Saving...' : 'Rename File'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RENAME FOLDER MODAL */}
      {showRenameFolderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Rename Folder</h3>
                <p className="text-xs text-slate-400">Update folder name in this section</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowRenameFolderModal(false);
                  setRenameFolderNameInput('');
                  setRenameFolderId(null);
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRenameFolder} className="space-y-4 text-xs text-slate-300">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">New Folder Name</label>
                <input
                  type="text"
                  required
                  value={renameFolderNameInput}
                  onChange={(e) => setRenameFolderNameInput(e.target.value)}
                  placeholder="e.g. Civil Drawings"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs font-semibold"
                  autoFocus
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowRenameFolderModal(false);
                    setRenameFolderNameInput('');
                    setRenameFolderId(null);
                  }}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={renameFolderSaving || !renameFolderNameInput.trim()}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50 cursor-pointer"
                >
                  {renameFolderSaving ? 'Saving...' : 'Rename Folder'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. RE-SUBMIT / NEW REVISION MODAL (Contractor only, for docs with comments) */}
      {selectedDocForRevision && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Upload New Document Revision</h3>
                <p className="text-xs text-slate-400">{selectedDocForRevision.documentNumber}: {selectedDocForRevision.title}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedDocForRevision(null);
                  setUploadFile(null);
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRevisionUpload} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">New Revision Label</label>
                <input
                  type="text"
                  required
                  value={uploadRevision}
                  onChange={(e) => setUploadRevision(e.target.value)}
                  placeholder="e.g. 1, A, Rev 1"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                />
                <span className="block text-[10px] text-slate-500 mt-1 italic">
                  Current document version is Rev {selectedDocForRevision.currentRevision}
                </span>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Revision Release Notes</label>
                <textarea
                  value={uploadComments}
                  onChange={(e) => setUploadComments(e.target.value)}
                  rows="3"
                  placeholder="Detail changes made in this revision..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                ></textarea>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Select New Revision File (PDF, Word, Excel, PPT, ZIP, DWG)</label>
                <input
                  type="file"
                  required
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  className="w-full text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-500/10 file:text-sky-400 hover:file:bg-sky-500/20 cursor-pointer pt-2"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedDocForRevision(null)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition flex items-center disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Submit Revision'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. REVIEW DOCUMENT MODAL */}
      {showReviewModal && selectedDocForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Submit Document Review</h3>
                <p className="text-xs text-slate-400">{selectedDocForReview.documentNumber} (Rev {selectedDocForReview.currentRevision})</p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleDocReview} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Review Status Decision</label>
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                >
                  <option value="Approved">Approved</option>
                  <option value="Approved with Comments">Approved with Comments</option>
                  <option value="Comments Issued">Comments Issued (Request Revision)</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Reviewer Comments</label>
                <textarea
                  required
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  rows="4"
                  placeholder="Detail comments or criteria for approval/revision requirements..."
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-slate-950 font-bold rounded-lg transition"
                >
                  Log Review Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. TRANSMIT DOCUMENT MODAL (Engineer to Employer) */}
      {showTransmitModal && selectedDocForTransmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Transmit Document package</h3>
                <p className="text-xs text-slate-400">{selectedDocForTransmit.documentNumber} (Rev {selectedDocForTransmit.currentRevision})</p>
              </div>
              <button
                type="button"
                onClick={() => setShowTransmitModal(false)}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleDocTransmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Destination Authority</label>
                <select
                  value={transmitToRole}
                  onChange={(e) => setTransmitToRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                >
                  <option value="Employer's Office">Employer's Office</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Transmission Remarks</label>
                <textarea
                  value={transmitComments}
                  onChange={(e) => setTransmitComments(e.target.value)}
                  rows="3"
                  placeholder="Optional transmission remarks..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowTransmitModal(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-slate-950 font-bold rounded-lg transition"
                >
                  Execute Transmission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showVerifyModal && selectedDocForVerify && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Log Physical Hard Copies Handover</h3>
                <p className="text-xs text-slate-400">{selectedDocForVerify.documentNumber} (Rev {selectedDocForVerify.currentRevision})</p>
              </div>
              <button
                type="button"
                onClick={() => setShowVerifyModal(false)}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2 text-[10px]">
              <span className="font-semibold text-slate-400 uppercase tracking-wider block">Expected Counts (Employer's Matrix)</span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <span className="block text-slate-500 font-semibold mb-0.5">A1 Drawings</span>
                  <span className="font-bold text-white">{selectedDocForVerify.submittalMatrixId.paperCopies.A1}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <span className="block text-slate-500 font-semibold mb-0.5">A3 Prints</span>
                  <span className="font-bold text-white">{selectedDocForVerify.submittalMatrixId.paperCopies.A3}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <span className="block text-slate-500">A4 Documents</span>
                  <span className="font-bold text-white">{selectedDocForVerify.submittalMatrixId.paperCopies.A4}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleVerifyHardCopies} className="space-y-4 text-xs">
              <p className="text-slate-400 text-[10px]">Enter counts actually handed over at site:</p>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">A1 Copies Received</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={verifyA1}
                    onChange={(e) => setVerifyA1(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">A3 Copies Received</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={verifyA3}
                    onChange={(e) => setVerifyA3(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">A4 Copies Received</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={verifyA4}
                    onChange={(e) => setVerifyA4(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowVerifyModal(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition"
                >
                  Verify Handover Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showShareModal && selectedDocForShare && selectedVersionForShare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Generate Secure Sharing Link</h3>
                <p className="text-xs text-slate-400">{selectedDocForShare.documentNumber} (Rev {selectedVersionForShare.revision})</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowShareModal(false);
                  setGeneratedShareLink('');
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!generatedShareLink ? (
              <form onSubmit={handleGenerateShareLink} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Link Expiration</label>
                  <select
                    value={shareExpiresHours}
                    onChange={(e) => setShareExpiresHours(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                  >
                    <option value="2">2 Hours (Quick Access)</option>
                    <option value="24">24 Hours (1 Day)</option>
                    <option value="168">168 Hours (7 Days)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1 uppercase tracking-wider">Access Passcode (Optional Security)</label>
                  <input
                    type="text"
                    value={sharePasscode}
                    onChange={(e) => setSharePasscode(e.target.value)}
                    placeholder="e.g. PMISSecret123 (leave empty for passwordless)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500 text-xs"
                  />
                  <span className="block text-[10px] text-slate-500 mt-1 italic">
                    If set, the recipient must enter this passcode to access/download files.
                  </span>
                </div>

                <div className="pt-2 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowShareModal(false)}
                    className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition"
                  >
                    Generate Secure Link
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 select-all font-mono text-[10px] break-all text-sky-400">
                  {generatedShareLink}
                </div>
                {sharePasscode && (
                  <p className="text-slate-300">
                    <span className="font-semibold text-slate-400">Security Passcode:</span> <span className="font-bold text-white font-mono">{sharePasscode}</span>
                  </p>
                )}
                <div className="bg-yellow-950/30 border border-yellow-900/60 p-2.5 rounded text-[10px] text-amber-400 flex items-start">
                  <AlertTriangle className="h-4 w-4 mr-1.5 flex-shrink-0 mt-0.5" />
                  <span>
                    This link allows direct electronic file retrieval matching PMIS Rule 14 without needing main database accounts.
                  </span>
                </div>
                <div className="pt-2 flex justify-between">
                  <button
                    onClick={() => {
                      setGuestToken(generatedShareLink.split('shareToken=')[1]);
                      setGuestMode(true);
                      handleVerifyGuestLink(generatedShareLink.split('shareToken=')[1]);
                      setShowShareModal(false);
                    }}
                    className="px-3 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-900/60 hover:bg-indigo-500 hover:text-white rounded-lg text-xs font-semibold transition"
                  >
                    Test Share Link
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedShareLink);
                      alert('Share link copied to clipboard!');
                    }}
                    className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg transition"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showHistoryModal && historyDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">PMIS Document Version History</h3>
                <p className="text-xs text-slate-400">{historyDoc.documentNumber}: {historyDoc.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto pr-1 flex-1 space-y-6 py-2 text-xs">
              {historyDoc.versions.map((ver, idx) => (
                <div key={ver._id} className="relative border-l-2 border-slate-800 pl-4 ml-2 pb-2">
                  <div className="absolute -left-1.5 top-0 bg-sky-400 w-3 h-3 rounded-full border border-slate-950"></div>

                  <div className="flex justify-between items-center mb-1 flex-wrap gap-1">
                    <span className="text-sm font-bold text-white">Revision {ver.revision}</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewRegisterDoc(historyDoc, ver)}
                        className="px-2 py-0.5 bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 rounded border border-sky-500/30 text-[10px] font-semibold flex items-center transition"
                        title="View Revision Inline"
                      >
                        <Eye className="mr-1 h-3 w-3" /> View
                      </button>
                      <button
                        onClick={() => handleDownloadSecureFile(documentsAPI.getDownloadUrl(ver._id), ver.originalName || historyDoc.title)}
                        className="px-2 py-0.5 bg-slate-800 text-slate-300 hover:bg-slate-700 rounded border border-slate-700 text-[10px] font-semibold flex items-center transition"
                        title="Download Revision File"
                      >
                        <Download className="mr-1 h-3 w-3" /> Download
                      </button>
                      <span className="text-[10px] text-slate-500">{new Date(ver.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-slate-400 mb-3 bg-slate-950/30 p-2.5 rounded-lg border border-slate-850/80">
                    <p><span className="font-semibold text-slate-500">File Name:</span> <span className="text-slate-300">{ver.originalName}</span></p>
                    <p><span className="font-semibold text-slate-500">Uploaded By:</span> {ver.uploadedBy?.name} ({ver.uploadedBy?.role})</p>
                    <p>
                      <span className="font-semibold text-slate-500">Review Status:</span>{' '}
                      <span className={`font-semibold ${ver.reviewStatus === 'Approved' ? 'text-green-400' : ver.reviewStatus === 'Comments Issued' ? 'text-rose-400' : 'text-amber-400'}`}>
                        {ver.reviewStatus}
                      </span>
                    </p>
                    {ver.reviewerComments && (
                      <p><span className="font-semibold text-slate-500">Review Comments:</span> <span className="text-slate-300 italic">"{ver.reviewerComments}"</span></p>
                    )}
                    <p>
                      <span className="font-semibold text-slate-500">Hard Copies Logged:</span>{' '}
                      <span className="text-slate-300">
                        A1={ver.hardCopiesReceived.A1}, A3={ver.hardCopiesReceived.A3}, A4={ver.hardCopiesReceived.A4}
                      </span>
                    </p>
                  </div>

                  <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Transmission Ledger:</span>
                  <div className="space-y-2 pl-2">
                    {ver.transmissionHistory.map((hist, hIdx) => (
                      <div key={hist._id} className="flex items-start text-[11px] text-slate-400 border-l border-slate-800 pl-2 py-0.5">
                        <ChevronRight className="h-3 w-3 mr-1 text-sky-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-slate-300">{hist.fromRole}</span>
                          <span className="text-slate-500"> ➔ </span>
                          <span className="font-semibold text-slate-300">{hist.toRole}</span>
                          <span className="text-[10px] text-slate-500 ml-2">({new Date(hist.transactedAt).toLocaleString()})</span>
                          <p className="text-slate-300 mt-0.5 font-medium">{hist.comments}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-white rounded-lg transition font-semibold text-xs"
              >
                Close Timeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. DOCUMENT PREVIEW MODAL */}
      {showPreviewModal && previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-6xl w-full h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 bg-slate-950/60 border-b border-slate-800 flex justify-between items-center flex-shrink-0">
              <div className="flex items-center space-x-3 min-w-0 pr-4">
                <div className="p-2 bg-sky-500/10 text-sky-400 rounded-xl flex-shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white truncate" title={previewDoc.title}>{previewDoc.title}</h3>
                  <p className="text-xs text-slate-400 font-mono truncate">{previewDoc.filename}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0">
                {previewDoc.viewUrl && (
                  <a
                    href={previewDoc.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-lg text-xs font-semibold flex items-center transition border border-slate-700"
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5 text-sky-400" /> New Tab
                  </a>
                )}
                {previewDoc.downloadUrl && (
                  <button
                    onClick={() => handleDownloadSecureFile(previewDoc.downloadUrl, previewDoc.filename)}
                    className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-lg text-xs font-bold flex items-center transition"
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    if (previewBlobUrl) {
                      URL.revokeObjectURL(previewBlobUrl);
                      setPreviewBlobUrl(null);
                    }
                    setPreviewBlob(null);
                  }}
                  className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                  title="Close Preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 bg-slate-950/40 p-3 sm:p-4 overflow-hidden flex items-center justify-center relative">
              {previewLoading ? (
                <div className="flex flex-col items-center justify-center py-20 text-sky-400 space-y-3">
                  <RefreshCw className="h-8 w-8 animate-spin" />
                  <span className="text-sm font-semibold text-slate-300">Loading document preview...</span>
                </div>
              ) : previewBlobUrl ? (
                (() => {
                  const mime = (previewDoc.mimeType || '').toLowerCase();
                  const filename = (previewDoc.filename || '').toLowerCase();

                  const isImage = mime.startsWith('image/') || /\.(png|jpe?g|gif|webp|svg)$/i.test(filename);
                  const isPdf = mime === 'application/pdf' || /\.pdf$/i.test(filename);
                  const isWord = mime.includes('word') || mime.includes('officedocument.wordprocessingml') || /\.(docx|doc)$/i.test(filename);
                  const isExcel = mime.includes('sheet') || mime.includes('excel') || mime.includes('spreadsheet') || /\.(xlsx|xls|csv)$/i.test(filename);
                  const isPowerPoint = mime.includes('presentation') || mime.includes('powerpoint') || /\.(pptx|ppt)$/i.test(filename);
                  const isText = mime.startsWith('text/') || mime.includes('json') || /\.(txt|json|md|log|xml)$/i.test(filename);
                  const isVideo = mime.startsWith('video/') || /\.(mp4|webm|ogg)$/i.test(filename);
                  const isAudio = mime.startsWith('audio/') || /\.(mp3|wav|ogg)$/i.test(filename);

                  if (isPdf) {
                    return (
                      <iframe
                        src={previewBlobUrl}
                        className="w-full h-full rounded-xl border border-slate-800 bg-white"
                        title={previewDoc.title}
                      />
                    );
                  }

                  if (isWord) {
                    return (
                      <DocxViewer
                        blob={previewBlob}
                        blobUrl={previewBlobUrl}
                        filename={previewDoc.filename}
                        downloadUrl={previewDoc.downloadUrl}
                        viewUrl={previewDoc.viewUrl}
                        onDownload={() => handleDownloadSecureFile(previewDoc.downloadUrl, previewDoc.filename)}
                      />
                    );
                  }

                  if (isExcel) {
                    return (
                      <ExcelViewer
                        blob={previewBlob}
                        blobUrl={previewBlobUrl}
                        filename={previewDoc.filename}
                        downloadUrl={previewDoc.downloadUrl}
                        viewUrl={previewDoc.viewUrl}
                        onDownload={() => handleDownloadSecureFile(previewDoc.downloadUrl, previewDoc.filename)}
                      />
                    );
                  }

                  if (isPowerPoint) {
                    return (
                      <PptxViewer
                        blob={previewBlob}
                        blobUrl={previewBlobUrl}
                        filename={previewDoc.filename}
                        downloadUrl={previewDoc.downloadUrl}
                        viewUrl={previewDoc.viewUrl}
                        onDownload={() => handleDownloadSecureFile(previewDoc.downloadUrl, previewDoc.filename)}
                      />
                    );
                  }

                  if (isImage) {
                    return (
                      <div className="max-w-full max-h-full flex items-center justify-center p-2">
                        <img
                          src={previewBlobUrl}
                          alt={previewDoc.title}
                          className="max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl border border-slate-800"
                        />
                      </div>
                    );
                  }

                  if (isText && previewTextContent) {
                    return (
                      <div className="w-full h-full p-4 bg-slate-950 rounded-xl border border-slate-800 overflow-auto font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                        {previewTextContent}
                      </div>
                    );
                  }

                  if (isVideo) {
                    return (
                      <video src={previewBlobUrl} controls className="max-h-[78vh] max-w-full rounded-xl shadow-xl" />
                    );
                  }

                  if (isAudio) {
                    return (
                      <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-4">
                        <p className="text-sm font-semibold text-slate-200">{previewDoc.filename}</p>
                        <audio src={previewBlobUrl} controls className="mx-auto" />
                      </div>
                    );
                  }

                  return (
                    <div className="text-center p-8 bg-slate-900/90 border border-slate-800 rounded-2xl max-w-md space-y-4 shadow-xl">
                      <div className="p-4 bg-sky-500/10 text-sky-400 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                        <FileText className="h-8 w-8" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white mb-1">Inline Preview Not Supported</h4>
                        <p className="text-xs text-slate-400">
                          Direct browser preview is not available for <span className="font-semibold text-slate-200">{filename}</span>. You can open or download the file.
                        </p>
                      </div>
                      <div className="flex justify-center space-x-3 pt-2">
                        {previewDoc.viewUrl && (
                          <a
                            href={previewDoc.viewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition border border-slate-700 flex items-center"
                          >
                            <ExternalLink className="mr-1.5 h-3.5 w-3.5 text-sky-400" /> Open in New Tab
                          </a>
                        )}
                        <button
                          onClick={() => handleDownloadSecureFile(previewDoc.downloadUrl, previewDoc.filename)}
                          className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-lg text-xs font-bold transition flex items-center"
                        >
                          <Download className="mr-1.5 h-3.5 w-3.5" /> Download File
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="text-center text-rose-400 text-xs font-semibold">
                  Failed to load document content for preview.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* View/Add Remark Chat Modal */}
      {showRemarkModal && (selectedDocForRemark || selectedSubDocForRemark) && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full h-[85vh] p-6 shadow-2xl flex flex-col border border-slate-100 animate-in fade-in zoom-in duration-200">

            {/* Chat Header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-amber-50 rounded-2xl border border-amber-100 text-amber-600">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-slate-900 text-base">File Remarks & Discussion</h3>
                  </div>
                  <p className="text-xs text-slate-500 font-medium truncate max-w-md font-semibold text-amber-800">
                    {(selectedSubDocForRemark || selectedDocForRemark)?.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setShowRemarkModal(false)}
                  className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                  title="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Chat Thread Messages Area */}
            <div className="flex-1 py-4 px-4 space-y-4 overflow-y-auto bg-slate-50/60 rounded-xl my-3 border border-slate-100/80 shadow-inner">
              {(() => {
                const activeChatDoc = selectedSubDocForRemark || selectedDocForRemark;
                const remarksList = activeChatDoc?.remarks || [];
                if (remarksList.length === 0) {
                  return (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400 space-y-2">
                      <MessageCircle className="h-12 w-12 text-slate-300 stroke-[1.5]" />
                      <p className="text-xs font-bold text-slate-500">No remarks added yet</p>
                      <p className="text-[11px] text-slate-400">Start the conversation or attach relevant files below</p>
                    </div>
                  );
                }

                const formatChatDateHeader = (dateObj) => {
                  const d = new Date(dateObj);
                  const now = new Date();
                  const isToday = d.toDateString() === now.toDateString();
                  const yesterday = new Date(now);
                  yesterday.setDate(now.getDate() - 1);
                  const isYesterday = d.toDateString() === yesterday.toDateString();

                  if (isToday) return 'Today';
                  if (isYesterday) return 'Yesterday';
                  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
                };

                let lastDateStr = null;

                return remarksList.map((msg, idx) => {
                  let rawName = msg.userName || 'User';
                  if (rawName === 'Engineer') rawName = 'ENGINEER';
                  const authorName = rawName;

                  const isMe = currentUser && (
                    (authorName.toLowerCase() === (currentUser.name || '').toLowerCase()) ||
                    (authorName.toLowerCase() === (currentUser.userId || '').toLowerCase()) ||
                    (msg.user && msg.user === currentUser._id)
                  );

                  const displayName = isMe ? `${authorName} (You)` : authorName;

                  const msgDateObj = msg.createdAt ? new Date(msg.createdAt) : new Date();
                  const msgDateStr = msgDateObj.toDateString();
                  const showDateDivider = msgDateStr !== lastDateStr;
                  if (showDateDivider) {
                    lastDateStr = msgDateStr;
                  }

                  return (
                    <React.Fragment key={msg._id || idx}>
                      {showDateDivider && (
                        <div className="flex justify-center my-2 select-none">
                          <span className="px-3.5 py-1 bg-white border border-slate-200 shadow-sm text-slate-600 rounded-full text-[10px] font-bold tracking-wide uppercase">
                            {formatChatDateHeader(msgDateObj)}
                          </span>
                        </div>
                      )}
                      <div
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div className="flex items-center space-x-1.5 mb-1 px-1 text-[10px] text-slate-400">
                          <span className="font-semibold text-slate-700">{displayName}</span>
                          <span>• {msgDateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>

                        <div
                          className={`px-4 py-2.5 rounded-2xl max-w-[85%] text-xs leading-relaxed shadow-sm ${isMe
                            ? 'bg-emerald-600 text-white rounded-tr-none font-medium'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-medium'
                            }`}
                        >
                          {/* Attachments rendering */}
                          {msg.attachments && msg.attachments.length > 0 && (
                            <div className="space-y-2 mb-1.5">
                              {msg.attachments.map((att, attIdx) => {
                                const mime = (att.mimeType || '').toLowerCase();
                                const filename = (att.originalName || att.filename || '').toLowerCase();
                                const isImg = mime.startsWith('image/') || /\.(png|jpe?g|gif|webp|svg)$/.test(filename);
                                const isExcel = mime.includes('sheet') || mime.includes('excel') || mime.includes('spreadsheet') || /\.(xlsx|xls|csv)$/.test(filename);
                                const isWord = mime.includes('word') || mime.includes('officedocument.wordprocessingml') || /\.(docx|doc)$/.test(filename);
                                const isPpt = mime.includes('presentation') || mime.includes('powerpoint') || /\.(pptx|ppt)$/.test(filename);
                                const isPdf = mime === 'application/pdf' || /\.pdf$/.test(filename);

                                const identifier = att.filename || att.filePath || att.originalName;
                                const attUrl = generalDocsAPI.getRemarkAttachmentUrl(getApiSectionName(activeSection), identifier, att.originalName);
                                const downloadUrl = `${attUrl}&download=true`;

                                if (isImg) {
                                  return (
                                    <div key={att._id || attIdx} className="rounded-xl overflow-hidden border border-black/10 max-w-xs bg-black/10">
                                      <img
                                        src={attUrl}
                                        alt={att.originalName}
                                        className="max-h-52 w-full object-cover cursor-pointer hover:opacity-90 transition"
                                        onClick={() => handleViewDocument({
                                          title: att.originalName,
                                          filename: att.originalName,
                                          mimeType: att.mimeType,
                                          viewUrl: attUrl,
                                          downloadUrl: downloadUrl
                                        })}
                                      />
                                      <div className={`p-1.5 px-2 text-[10px] flex justify-between items-center ${isMe ? 'bg-emerald-700/80 text-emerald-100' : 'bg-slate-100 text-slate-700'}`}>
                                        <span className="truncate max-w-[140px] font-semibold">{att.originalName}</span>
                                        <button
                                          type="button"
                                          onClick={() => handleDownloadSecureFile(downloadUrl, att.originalName)}
                                          className={`font-bold ml-2 hover:underline cursor-pointer ${isMe ? 'text-white' : 'text-emerald-600'}`}
                                        >
                                          Download
                                        </button>
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <div key={att._id || attIdx} className={`p-2.5 rounded-xl border flex items-center space-x-3 max-w-xs ${isMe ? 'bg-emerald-700/60 border-emerald-500/40 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                                    <div className={`p-2 rounded-lg flex-shrink-0 ${
                                      isMe
                                        ? 'bg-white/20 text-white'
                                        : isExcel
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : isWord
                                        ? 'bg-blue-100 text-blue-700'
                                        : isPpt
                                        ? 'bg-amber-100 text-amber-700'
                                        : isPdf
                                        ? 'bg-rose-100 text-rose-700'
                                        : 'bg-slate-100 text-slate-700'
                                    }`}>
                                      {isExcel ? (
                                        <FileSpreadsheet className="h-5 w-5" />
                                      ) : isWord ? (
                                        <FileText className="h-5 w-5" />
                                      ) : isPpt ? (
                                        <Presentation className="h-5 w-5" />
                                      ) : isPdf ? (
                                        <FileText className="h-5 w-5" />
                                      ) : (
                                        <File className="h-5 w-5" />
                                      )}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleViewDocument({
                                        title: att.originalName,
                                        filename: att.originalName,
                                        mimeType: att.mimeType,
                                        viewUrl: attUrl,
                                        downloadUrl: downloadUrl
                                      })}
                                      className="flex-1 min-w-0 text-left cursor-pointer group"
                                    >
                                      <p className="text-xs font-semibold truncate group-hover:underline" title={att.originalName}>{att.originalName}</p>
                                      <p className={`text-[10px] ${isMe ? 'text-emerald-100' : 'text-slate-400'}`}>
                                        {att.fileSize ? `${(att.fileSize / 1024).toFixed(1)} KB` : 'Click to preview'}
                                      </p>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadSecureFile(downloadUrl, att.originalName)}
                                      className={`p-1.5 rounded-lg transition cursor-pointer ${isMe ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700'}`}
                                      title="Download File"
                                    >
                                      <Download className="h-4 w-4" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          {msg.text && <div>{msg.text}</div>}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                });
              })()}
            </div>

            {/* WhatsApp-style Input Send Bar */}
            <form onSubmit={handleSaveRemark} className="flex flex-col pt-2 border-t border-slate-100 flex-shrink-0 space-y-2">
              {remarkFile && (
                <div className="p-2 px-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-900 animate-in fade-in">
                  <div className="flex items-center space-x-2 truncate">
                    {/\.(xlsx|xls|csv)$/i.test(remarkFile.name) ? (
                      <FileSpreadsheet className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    ) : /\.(docx|doc)$/i.test(remarkFile.name) ? (
                      <FileText className="h-4 w-4 text-blue-600 flex-shrink-0" />
                    ) : /\.(pptx|ppt)$/i.test(remarkFile.name) ? (
                      <Presentation className="h-4 w-4 text-amber-600 flex-shrink-0" />
                    ) : /\.pdf$/i.test(remarkFile.name) ? (
                      <FileText className="h-4 w-4 text-rose-600 flex-shrink-0" />
                    ) : (
                      <Paperclip className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    )}
                    <span className="font-semibold truncate max-w-xs">{remarkFile.name}</span>
                    <span className="text-[10px] text-emerald-600">({(remarkFile.size / 1024).toFixed(1)} KB)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRemarkFile(null);
                      if (remarkFileInputRef.current) remarkFileInputRef.current.value = '';
                    }}
                    className="p-1 text-emerald-700 hover:text-emerald-900 rounded-md hover:bg-emerald-100 transition cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <input
                  type="file"
                  ref={remarkFileInputRef}
                  accept="*/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.zip,.rar,.7z,.png,.jpg,.jpeg,.webp,.svg,.dwg"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setRemarkFile(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => remarkFileInputRef.current?.click()}
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 rounded-xl transition cursor-pointer flex items-center justify-center flex-shrink-0"
                  title="Attach file (Images, Documents, PDFs, etc.)"
                >
                  <Paperclip className="h-4 w-4 stroke-[2.2]" />
                </button>
                <input
                  type="text"
                  value={remarkText}
                  onChange={(e) => setRemarkText(e.target.value)}
                  placeholder="Type your remark here..."
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
                <button
                  type="submit"
                  disabled={remarkSaving || (!remarkText.trim() && !remarkFile)}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition shadow-sm disabled:opacity-40 flex items-center space-x-1.5 cursor-pointer flex-shrink-0"
                >
                  {remarkSaving ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <span>Send</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Sub-Document / Revision Modal */}
      {showSubDocModal && selectedParentDoc && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-800 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-start pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-bold text-lg text-white">Upload Document</h3>
                <p className="text-xs text-slate-400 mt-0.5 truncate max-w-xs">
                  Target File: <span className="text-sky-400 font-semibold">{selectedParentDoc.name}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowSubDocModal(false);
                  setSelectedParentDoc(null);
                }}
                className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-500/20 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubDocument} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  DOCUMENT NAME / TITLE
                </label>
                <input
                  type="text"
                  placeholder="e.g. Addendum 4 or Tender Drawing Section"
                  value={subDocTitleInput}
                  onChange={(e) => setSubDocTitleInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  SELECT FILE (PDF, WORD, EXCEL, PPT, ZIP, DWG)
                </label>
                <div className="flex items-center space-x-3 bg-slate-800/90 border border-slate-700 p-2.5 rounded-xl">
                  <label className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-lg cursor-pointer transition shadow-sm">
                    Choose File
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setSubDocFileInput(e.target.files[0] || null)}
                    />
                  </label>
                  <span className="text-xs text-slate-300 truncate max-w-[200px]">
                    {subDocFileInput ? subDocFileInput.name : 'No file chosen'}
                  </span>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setShowSubDocModal(false);
                    setSelectedParentDoc(null);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={subDocSaving || !subDocFileInput}
                  className="px-5 py-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition shadow-lg flex items-center space-x-1.5 cursor-pointer"
                >
                  {subDocSaving ? 'Uploading...' : 'Upload File'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Rename Sub-Document Modal */}
      {renameSubDocModal && selectedSubDocForRename && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-base text-slate-900">Rename Sub-Document</h3>
              <button
                type="button"
                onClick={() => {
                  setRenameSubDocModal(false);
                  setSelectedSubDocForRename(null);
                }}
                className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleRenameSubDocumentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  New Name
                </label>
                <input
                  type="text"
                  value={subRenameNameInput}
                  onChange={(e) => setSubRenameNameInput(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                  autoFocus
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setRenameSubDocModal(false);
                    setSelectedSubDocForRename(null);
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!subRenameNameInput.trim()}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition shadow-md cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* RFI Floating Form Modal */}
      {showRfiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-lg p-6 md:p-8 bg-white/95 backdrop-blur-xl rounded-3xl border border-white/80 shadow-2xl text-slate-900">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-sky-100 text-sky-700 rounded-2xl">
                  <FileQuestion className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    Add RFI Document
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold">
                    Upload RFI and attach to target section folder
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRfiModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleRfiSubmit} className="space-y-4">

              {/* 1. Select Section */}
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  Select Section <span className="text-rose-500">*</span>
                </label>
                <select
                  value={rfiSelectedSection}
                  onChange={(e) => {
                    setRfiSelectedSection(e.target.value);
                    setRfiSelectedMainFolder('Root');
                    setRfiSelectedSubFolder('');
                    setRfiSelectedFolder('Root');
                  }}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition cursor-pointer"
                  required
                >
                  {rfiAvailableSections.map((sec) => (
                    <option key={sec.value} value={sec.value}>
                      {sec.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Select Main Folder */}
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
                  <span>Select Folder <span className="text-rose-500">*</span></span>
                  {rfiFoldersLoading && (
                    <span className="text-[10px] text-sky-600 font-semibold flex items-center">
                      <RefreshCw className="h-3 w-3 animate-spin mr-1" /> Loading folders...
                    </span>
                  )}
                </label>
                <select
                  value={rfiSelectedMainFolder}
                  onChange={(e) => handleMainFolderChange(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition cursor-pointer"
                  required
                >
                  <option value="Root">Root Folder</option>
                  {rfiMainFolders.map((mainF) => {
                    const mId = getFolderId(mainF);
                    const subs = getAllNestedSubfolders(mId);
                    return (
                      <option key={mId} value={mId}>
                        📁 {mainF.name} {subs.length > 0 ? `(${subs.length} subfolder${subs.length === 1 ? '' : 's'})` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* 2b. Select Sub-Folder (Appears dynamically when selected main folder has nested subfolders) */}
              {rfiSelectedMainFolder !== 'Root' && getAllNestedSubfolders(rfiSelectedMainFolder).length > 0 && (
                <div className="animate-fade-in pl-3 border-l-2 border-sky-400 space-y-1">
                  <label className="text-xs font-bold text-sky-800 uppercase tracking-wider block flex items-center space-x-1">
                    <Folder className="h-3.5 w-3.5 text-sky-600" />
                    <span>Select Sub-Folder (Optional)</span>
                  </label>
                  <select
                    value={rfiSelectedSubFolder}
                    onChange={(e) => handleSubFolderChange(e.target.value)}
                    className="w-full px-4 py-2.5 bg-sky-50/80 border border-sky-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition cursor-pointer"
                  >
                    <option value="">
                      (Upload directly in Main Folder: "{rfiMainFolders.find(f => getFolderId(f) === rfiSelectedMainFolder)?.name || 'Main Folder'}")
                    </option>
                    {getAllNestedSubfolders(rfiSelectedMainFolder).map((subF) => {
                      const sId = getFolderId(subF);
                      const indentStr = '\u00A0\u00A0\u00A0\u00A0'.repeat(subF.depth - 1);
                      return (
                        <option key={sId} value={sId}>
                          {indentStr}└─ 📁 {subF.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              {/* 3. Attachment Files */}
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  Attachment Files <span className="text-rose-500">*</span>
                </label>
                <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 hover:bg-slate-100/80 transition text-center cursor-pointer">
                  <input
                    type="file"
                    required
                    onChange={handleRfiFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center space-y-1.5">
                    <UploadCloud className="h-8 w-8 text-sky-600" />
                    {rfiFileInput ? (
                      <p className="text-xs font-bold text-emerald-700 truncate max-w-xs">
                        Selected: {rfiFileInput.name} ({(rfiFileInput.size / 1024).toFixed(1)} KB)
                      </p>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-slate-700">Click to choose a file</p>
                        <p className="text-[10px] text-slate-400 font-medium">Supports PDF, DWG, DOCX, XLSX, PPTX, Images, etc.</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. Add File Name */}
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  Add File Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={rfiFileNameInput}
                  onChange={(e) => setRfiFileNameInput(e.target.value)}
                  placeholder="Enter file display name"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold transition"
                />
              </div>

              {/* 5. Cancel & Submit Buttons */}
              <div className="flex space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRfiModal(false)}
                  className="w-1/2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={rfiSubmitting}
                  className="w-1/2 py-2.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm transition flex justify-center items-center shadow-md shadow-sky-600/20 disabled:opacity-50 cursor-pointer"
                >
                  {rfiSubmitting ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Floating Contact Directory Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-scale-up">

            {/* Modal Header */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-sky-950 p-5 px-6 flex items-center justify-between border-b border-slate-800 text-white">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-sky-500/20 text-sky-300 rounded-xl border border-sky-400/30">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-black text-white tracking-wide">
                    Key Project Contacts & Directory
                  </h3>
                  <p className="text-xs text-sky-200 font-medium">
                    MMRCL Officers Contact Information Matrix
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowContactModal(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition duration-150 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body / Toolbar */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {/* Search Bar */}
              <div className="relative max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by Name, Organization, Department, Designation, Email..."
                  value={contactSearch}
                  onChange={(e) => setContactSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition"
                />
                {contactSearch && (
                  <button
                    onClick={() => setContactSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Contacts Table matching Screenshot 2 precisely */}
              <div className="overflow-x-auto rounded-xl border border-slate-300 shadow-2xs bg-white">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 font-extrabold uppercase tracking-wider text-[11px] md:text-xs border-b border-slate-300">
                      <th className="py-3 px-4 text-center border-r border-slate-300 w-16">Sr No</th>
                      <th className="py-3 px-4 text-center border-r border-slate-300 w-36 whitespace-nowrap">Key Stack Holder</th>
                      <th className="py-3 px-4 border-r border-slate-300 w-36">Department</th>
                      <th className="py-3 px-4 border-r border-slate-300">Name</th>
                      <th className="py-3 px-4 border-r border-slate-300">Designation</th>
                      <th className="py-3 px-4 border-r border-slate-300">Contact No</th>
                      <th className="py-3 px-4">E-mail id</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300 text-slate-800 font-medium">
                    {contactDirectoryData.map((deptGroup) => {
                      const filteredContacts = deptGroup.contacts.filter(c =>
                        !contactSearch ||
                        c.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
                        c.designation.toLowerCase().includes(contactSearch.toLowerCase()) ||
                        c.email.toLowerCase().includes(contactSearch.toLowerCase()) ||
                        c.phone.includes(contactSearch) ||
                        deptGroup.department.toLowerCase().includes(contactSearch.toLowerCase()) ||
                        (deptGroup.organization && deptGroup.organization.toLowerCase().includes(contactSearch.toLowerCase()))
                      );

                      if (filteredContacts.length === 0) return null;

                      return filteredContacts.map((contact, idx) => (
                        <tr key={`${deptGroup.srNo}-${contact.email}`} className="hover:bg-sky-50/50 transition duration-150 border-b border-slate-200">
                          {idx === 0 && (
                            <td
                              rowSpan={filteredContacts.length}
                              className="py-3 px-4 text-center font-black text-slate-900 border-r border-slate-300 bg-slate-50/50 align-top border-b border-slate-300"
                            >
                              {deptGroup.srNo}
                            </td>
                          )}
                          {idx === 0 && (
                            <td
                              rowSpan={filteredContacts.length}
                              className="py-3 px-4 text-center border-r border-slate-300 bg-slate-50/50 align-top border-b border-slate-300"
                            >
                              <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider whitespace-nowrap shadow-2xs ${deptGroup.organization === 'MMRCL'
                                ? 'bg-sky-100 text-sky-800 border border-sky-300'
                                : deptGroup.organization === 'PMC'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : 'bg-amber-100 text-amber-800 border border-amber-300'
                                }`}>
                                {deptGroup.organization}
                              </span>
                            </td>
                          )}
                          {idx === 0 && (
                            <td
                              rowSpan={filteredContacts.length}
                              className="py-3 px-4 font-extrabold text-slate-900 border-r border-slate-300 bg-slate-50/50 align-top border-b border-slate-300"
                            >
                              {deptGroup.department}
                            </td>
                          )}
                          <td className="py-3 px-4 font-bold text-slate-900 border-r border-slate-200">
                            {contact.name}
                          </td>
                          <td className="py-3 px-4 text-slate-700 border-r border-slate-200">
                            {contact.designation}
                          </td>
                          <td className="py-3 px-4 border-r border-slate-200 font-semibold text-slate-900 whitespace-nowrap">
                            <a href={`tel:${contact.phone}`} className="text-sky-700 hover:text-sky-900 hover:underline">
                              {contact.phone}
                            </a>
                          </td>
                          <td className="py-3 px-4 text-slate-700 font-medium">
                            <a href={`mailto:${contact.email}`} className="text-indigo-700 hover:text-indigo-900 hover:underline">
                              {contact.email}
                            </a>
                          </td>
                        </tr>
                      ));
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 px-6 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500 font-semibold">
              <span>Total Departments: {contactDirectoryData.length} | Total Contacts: {contactDirectoryData.reduce((acc, curr) => acc + curr.contacts.length, 0)}</span>
              <button
                onClick={() => setShowContactModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition duration-150 shadow-xs cursor-pointer"
              >
                Close Directory
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
