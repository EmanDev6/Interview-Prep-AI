import React from 'react'

const SkeletonLoader = () => {
  return (
    <>
      {/* First Skeleton Block */}
      <div role="status" class="animate-pulse space-y-4 max-w-3xl">
        <div class="h-6 bg-gray-200 rounded-md dark:bg-gray-700 w-1/2"></div>
        
        {/* Inner Content Block 1 */}
        <div class="space-y-2">
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-full"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-11/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-10/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-9/12"></div>
        </div>

        {/* Inner Content Block 2 */}
        <div class=" bg-gray-100 dark:bg-gray-700 rounded p-4 space-y-2">
          <div class="h-2.5 bg-gray-300 rounded w-3/4"></div>
          <div class="h-2.5 bg-gray-300 rounded w-2/3"></div>
          <div class="h-2.5 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
      
      {/* Spacer and Second Skeleton Block (starts around line 24/25) */}
      <div role="status" class="animate-pulse space-y-4 max-w-3xl mt-10">
        <div class="h-4 bg-gray-200 rounded-md dark:bg-gray-700 w-1/2"></div>
        
        {/* Inner Content Block 3 (starts around line 29) */}
        <div class="space-y-2">
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-full"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-11/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-10/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-9/12"></div>
        </div>

        <div class="space-y-2">
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-full"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-11/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-10/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-9/12"></div>
        </div>
        
        {/* Inner Content Block 4 (starts around line 41) */}
        <div class=" bg-gray-100 dark:bg-gray-700 rounded p-4 space-y-2">
          <div class="h-3 bg-gray-300 rounded w-3/4"></div>
          <div class="h-2.5 bg-gray-300 rounded w-2/3"></div>
        </div>
        
        {/* Inner Content Block 5 (starts around line 46) */}
        <div class="h-4 bg-gray-200 rounded-md dark:bg-gray-700 w-1/2 at-8"></div>
        
        {/* Inner Content Block 6 (starts around line 49) */}
        <div class="space-y-2">
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-full"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-11/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-10/12"></div>
          <div class="h-3 bg-gray-200 rounded dark:bg-gray-700 w-9/12"></div>
        </div>
        
      </div>
    </>
  );
};

// ... (export statement likely follows)
  

export default SkeletonLoader