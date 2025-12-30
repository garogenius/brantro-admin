import axios from 'axios';

/**
 * Updates a social account with the given data.
 * @param accountId - The ID of the social account to update.
 * @param data - The data to update the social account with.
 * @returns A promise resolving to the updated social account.
 */
export const updateSocialAccount = async (accountId: string | number, data: any) => {
  try {
    const id = typeof accountId === 'number' ? String(accountId) : accountId;
    console.debug('[api] updateSocialAccount ->', { id, data });
    const response = await axios.put(`/api/social-accounts/${id}`, data, {
      headers: { 'Content-Type': 'application/json' },
    });
    console.debug('[api] updateSocialAccount response ->', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating social account:', error);
    throw error;
  }
};