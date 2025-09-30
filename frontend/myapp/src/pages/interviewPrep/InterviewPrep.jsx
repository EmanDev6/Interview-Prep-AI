import React, { useState, useEffect} from 'react'
import { useParams } from 'react-router-dom';
import moment from 'moment';
import {AnimatePresence, motion} from "framer-motion";
import { LuAlertCircle, LuList } from 'react-icons/lu';
import SpinnerLoader from '../../comp/Loader/SpinnerLoader';
import { toast } from "react-hot-toast";
import DashboardLayout from '../../comp/layouts/DashboardLayout';
import RoleInfoLayout from './comp/RoleInfoLayout';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import QuestionCard from '../../comp/Cards/QuestionCard';
import Drawer from '../../comp/Drawer';
import SkeletonLoader from '../../comp/Loader/SkeletonLoader';
import AIResponsePreview from './comp/AIResponsePreview';

const InterviewPrep = () => {
  const { sessionId } = useParams();

  const [sessionData, setSessionData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const [openLeanMoreDrawer, setOpenLeanMoreDrawer] = useState(false);
  const [explanation, setExplanation] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isUpdateLoader, setIsUpdateLoader] = useState(false);

  // Fetch session data by session id
  const fetchSessionDetailsById = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.SESSION.GET_ONE(sessionId)
      );

      if (response.data && response.data.session) {
        setSessionData(response.data.session);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }; 

  // Generate Concept Explanation
  const generateConceptExplanation = async (question) => {
    try {
  // 1. Reset State
  setErrorMsg("");
  setExplanation(null);
  
  // 2. Set Loading/UI State
  setIsLoading(true);
  setOpenLeanMoreDrawer(true);

  // 3. API Call
  const response = await axiosInstance.post(
    API_PATHS.AI.GENERATE_EXPLANATION,
    {
      question,
    }
  );
  
  // 4. Success Handling
  if (response.data) {
    setExplanation(response.data);
  }
} catch (error) {
  // 5. Error Handling
  setExplanation(null);
  setErrorMsg("Failed to generate explanation. Try again later");
  console.error("Error:", error);
} finally {
  // 6. Final State Reset
  setIsLoading(false);
}
  }; 

  // Pin Question
  const toggleQuestionPinStatus = async (questionId) => {
    try {
    const response = await axiosInstance.post(
      API_PATHS.QUESTION.PIN(questionId)
    );

    console.log(response);

    if (response.data && response.data.question) {
      // toast.success('Question Pinned Successfully')
      fetchSessionDetailsById();
    }
  } catch (error) {
    console.error("Error:", error);
  }
};
  

  // Add more questions to a session
  const uploadMoreQuestions = async () => {
    try {
  setIsUpdateLoader(true);

  // Call AI API to generate questions
  const aiResponse = await axiosInstance.post(
    API_PATHS.AI.GENERATE_QUESTIONS,
    {
      role: sessionData?.role,
      experience: sessionData?.experience,
      topicsToFocus: sessionData?.topicsToFocus,
      numberOfQuestions: 10,
    }
  );
     // Should be array like [{question, answer}, ...]
        const generatedQuestions = aiResponse.data;

        const response = await axiosInstance.post(
         API_PATHS.QUESTION.ADD_TO_SESSION,
         {
           sessionId,
           questions: generatedQuestions,
          }
       );

       if (response.data) {
         toast.success("Added More Q&A!!");
         fetchSessionDetailsById();
     }

       } catch (error) {
       if (error.response && error.response.data.message) {
         setError(error.response.data.message);
       } else {
         setError("Something went wrong. Please try again.");
       }
    } finally {
      setIsUpdateLoader(false);
    }
  }; 

  useEffect(() => {
    if (sessionId) {
      fetchSessionDetailsById();
    }
    return () => {};
  }, []);
  return (
    <DashboardLayout>
      <RoleInfoLayout
      role={sessionData?.role || ""}
    topicsToFocus={sessionData?.topicsToFocus || ""}
    experience={sessionData?.experience || "-"}
    questions={sessionData?.questions?.length || "-"}
    description={sessionData?.description || ""}
    lastUpdated={
      sessionData?.updatedAt
       ? moment(sessionData.updatedAt).format("Do MMM YYYY")
       : ""
    }
    />

    <div className='container mx-auto pt-4 pb-4 md:px-0'>
      <h2 className='text-lg font-semibold color-black'>Interview Q & A</h2>

      <div className='grid grid-cols-12 gap-4 mt-5 mb-10'>
        <div
          className={`col-span-12 ${
            openLeanMoreDrawer ? "md:col-span-7" : "md:col-span-8"
          }`}
          >
            <AnimatePresence>
              {sessionData?.questions?.map((data, index) => {
                return (
                  <motion.dev
                  key={data._id || index}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                      duration: 0.4,
                      type: "spring",
                      stiffness: 100,
                      delay: index * 0.1,
                      damping: 15,
                  }}
                  layout //This is the key prop that animates postion changes
                  layoutId={`question-${data._id || index}`} //Helps framer track spacific items
                  >
                  <>
                  <QuestionCard 
                  question={data?.question}
                  answer={data?.answer}
                  onLearnMore={() => 
                    generateConceptExplanation(data.question)
                  }
                  isPinned={data?.isPinned}
                  onTogglePin={() => toggleQuestionPinStatus(data._id)}
                  >
                  </QuestionCard>
                  
                  {!isLoading &&
                      sessionData?.questions?.length === index + 1 && (
                        <div className="flex items-center justify-center mt-5">
                          <button
                            className="flex items-center gap-3 text-sm text-white font-medium bg-black px-5 py-2 mr-2 rounded text-nowrap cursor-pointer"
                            disabled={isLoading || isUpdateLoader}
                            onClick={uploadMoreQuestions}
                             >
                                {isUpdateLoader ? (
                                   <SpinnerLoader />
                                       ) : (
                               <LuList className="text-lg" />
                                       )} {" "}
                                    Load More
                              </button>
                          </div>
                        )}
                        </>
                  </motion.dev>
                );
              })}
            </AnimatePresence>
          </div>
      </div>
      <div>
        <Drawer
  isOpen={openLeanMoreDrawer}
  onClose={() => setOpenLeanMoreDrawer(false)}
  title={!isLoading && explanation?.title}
>
  {/* Conditional Error Message */}
  {errorMsg && (
    <p className="flex gap-2 text-sm text-amber-600 font-medium">
      <LuAlertCircle className="mt-1" />
      {errorMsg}
    </p>
  )}
  {isLoading && <SkeletonLoader/>}

  {/* Conditional AI Response Preview */}
  {!isLoading && explanation && (
    <AIResponsePreview content={explanation?.explanation} />
  )}
</Drawer>
      </div>
    </div>
    </DashboardLayout>
  )
}

export default InterviewPrep